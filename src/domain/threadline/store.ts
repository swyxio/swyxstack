import {
  createId,
  createSlug,
  identityKey,
  normalizeIdentityValue,
} from './ids'
import { seededEvents, seededParticipants, seededRegistrations } from './seed'
import type {
  AddSocialProofInput,
  AuditEntry,
  CreateEventInput,
  EventRecord,
  EventRegistration,
  ParticipantProfile,
  RegisterForEventInput,
  ResolveParticipantInput,
} from './types'

interface ThreadlineState {
  events: EventRecord[]
  participants: ParticipantProfile[]
  registrations: EventRegistration[]
  audits: AuditEntry[]
  idempotency: Map<string, RegistrationResult>
}

interface RegistrationResult {
  event: EventRecord
  participant: ParticipantProfile
  registration: EventRegistration
}

const globalState = globalThis as typeof globalThis & {
  __threadlineState?: ThreadlineState
}

function createInitialState(): ThreadlineState {
  return {
    events: structuredClone(seededEvents),
    participants: structuredClone(seededParticipants),
    registrations: structuredClone(seededRegistrations),
    audits: [],
    idempotency: new Map(),
  }
}

function getState() {
  globalState.__threadlineState ??= createInitialState()
  return globalState.__threadlineState
}

function timestamp() {
  return new Date().toISOString()
}

function audit(
  action: string,
  resourceType: AuditEntry['resourceType'],
  resourceId: string,
  metadata: AuditEntry['metadata'] = {},
) {
  getState().audits.unshift({
    id: createId('aud'),
    action,
    actor: 'api',
    resourceType,
    resourceId,
    metadata,
    createdAt: timestamp(),
  })
}

export function listEvents() {
  return getState().events
}

export function getEvent(eventIdOrSlug: string) {
  return getState().events.find(
    (event) => event.id === eventIdOrSlug || event.slug === eventIdOrSlug,
  )
}

export function createEvent(input: CreateEventInput) {
  const now = timestamp()
  const baseSlug = createSlug(input.title)
  const event: EventRecord = {
    id: createId('evt'),
    slug: baseSlug,
    title: input.title.trim(),
    description: input.description.trim(),
    status: 'published',
    startsAt: input.startsAt,
    endsAt: input.endsAt,
    timezone: input.timezone ?? 'UTC',
    locationName: input.locationName,
    capacity: input.capacity ?? 100,
    tags: input.tags ?? [],
    sessions: [],
    createdAt: now,
    updatedAt: now,
  }

  getState().events.unshift(event)
  audit('event.created', 'event', event.id, { slug: event.slug })
  return event
}

export function resolveParticipant(input: ResolveParticipantInput) {
  const state = getState()
  const key = identityKey(input.identity.provider, input.identity.value)
  const existing = state.participants.find((participant) =>
    participant.identities.some(
      (identity) => identityKey(identity.provider, identity.value) === key,
    ),
  )

  if (existing) {
    const updated: ParticipantProfile = {
      ...existing,
      displayName: input.displayName?.trim() || existing.displayName,
      headline: input.headline?.trim() || existing.headline,
      updatedAt: timestamp(),
    }
    state.participants = state.participants.map((participant) =>
      participant.id === existing.id ? updated : participant,
    )
    audit('participant.resolved', 'participant', updated.id, {
      provider: input.identity.provider,
      matched: true,
    })
    return updated
  }

  const now = timestamp()
  const participant: ParticipantProfile = {
    id: createId('ptc'),
    displayName:
      input.displayName?.trim() ||
      normalizeIdentityValue(input.identity.value).split('@')[0],
    headline: input.headline?.trim(),
    identities: [
      {
        provider: input.identity.provider,
        value: normalizeIdentityValue(input.identity.value),
      },
    ],
    socialProof: [],
    createdAt: now,
    updatedAt: now,
  }

  state.participants.unshift(participant)
  audit('participant.created', 'participant', participant.id, {
    provider: input.identity.provider,
  })
  return participant
}

export function getParticipant(participantId: string) {
  return getState().participants.find(
    (participant) => participant.id === participantId,
  )
}

export function listEventRegistrations(eventIdOrSlug: string) {
  const event = getEvent(eventIdOrSlug)
  if (!event) return undefined

  return getState()
    .registrations.filter((registration) => registration.eventId === event.id)
    .map((registration) => ({
      ...registration,
      participant: getParticipant(registration.participantId),
    }))
}

export function registerForEvent(
  eventIdOrSlug: string,
  input: RegisterForEventInput,
  idempotencyKey?: string,
): RegistrationResult | undefined {
  const state = getState()
  const existingResult = idempotencyKey
    ? state.idempotency.get(idempotencyKey)
    : undefined
  if (existingResult) return existingResult

  const event = getEvent(eventIdOrSlug)
  if (!event) return undefined

  const participant = resolveParticipant(input)
  const existingRegistration = state.registrations.find(
    (registration) =>
      registration.eventId === event.id &&
      registration.participantId === participant.id,
  )

  if (existingRegistration) {
    const updated: EventRegistration = {
      ...existingRegistration,
      status: input.status ?? existingRegistration.status,
      answers: { ...existingRegistration.answers, ...input.answers },
      source: input.source ?? existingRegistration.source,
      updatedAt: timestamp(),
    }
    state.registrations = state.registrations.map((registration) =>
      registration.id === updated.id ? updated : registration,
    )
    const result = { event, participant, registration: updated }
    if (idempotencyKey) state.idempotency.set(idempotencyKey, result)
    audit('registration.updated', 'registration', updated.id, {
      eventId: event.id,
      participantId: participant.id,
    })
    return result
  }

  const now = timestamp()
  const currentCount = state.registrations.filter(
    (registration) =>
      registration.eventId === event.id && registration.status === 'going',
  ).length
  const registration: EventRegistration = {
    id: createId('reg'),
    eventId: event.id,
    participantId: participant.id,
    status:
      input.status ?? (currentCount >= event.capacity ? 'waitlisted' : 'going'),
    answers: input.answers ?? {},
    source: input.source ?? 'api',
    createdAt: now,
    updatedAt: now,
  }

  state.registrations.unshift(registration)
  const result = { event, participant, registration }
  if (idempotencyKey) state.idempotency.set(idempotencyKey, result)
  audit('registration.created', 'registration', registration.id, {
    eventId: event.id,
    participantId: participant.id,
  })
  return result
}

export function addSocialProof(
  participantId: string,
  input: AddSocialProofInput,
) {
  const state = getState()
  const participant = getParticipant(participantId)
  if (!participant) return undefined

  const proof = {
    id: createId('spf'),
    kind: input.kind,
    label: input.label.trim(),
    url: input.url,
    issuer: input.issuer,
    confidence: input.confidence ?? 0.7,
    createdAt: timestamp(),
  }
  const updated = {
    ...participant,
    socialProof: [proof, ...participant.socialProof],
    updatedAt: timestamp(),
  }
  state.participants = state.participants.map((candidate) =>
    candidate.id === participantId ? updated : candidate,
  )
  audit('social_proof.added', 'social_proof', proof.id, { participantId })
  return { participant: updated, proof }
}

export function listAuditEntries() {
  return getState().audits.slice(0, 100)
}

export function resetThreadlineStateForTests() {
  globalState.__threadlineState = createInitialState()
}
