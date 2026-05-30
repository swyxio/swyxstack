import type {
  AddSocialProofInput,
  EventRecord,
  EventRegistration,
  ParticipantProfile,
  RegisterForEventInput,
  ResolveParticipantInput,
} from '#/domain/threadline/types'

type ApiEnvelope<T> =
  | { ok: true; data: T; requestId: string }
  | { ok: false; error: { code: string; message: string }; requestId: string }

async function request<T>(path: string, init?: RequestInit) {
  const response = await fetch(`/api/v1${path}`, {
    ...init,
    headers: {
      'content-type': 'application/json',
      ...init?.headers,
    },
  })
  const envelope: ApiEnvelope<T> = await response.json()
  if (!envelope.ok) {
    throw new Error(`${envelope.error.code}: ${envelope.error.message}`)
  }
  return envelope.data
}

export function listEvents() {
  return request<{ events: EventRecord[] }>('/events')
}

export function resolveParticipant(input: ResolveParticipantInput) {
  return request<{ participant: ParticipantProfile }>('/participants/resolve', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function registerForEvent(
  eventId: string,
  input: RegisterForEventInput,
  idempotencyKey: string,
) {
  return request<{
    event: EventRecord
    participant: ParticipantProfile
    registration: EventRegistration
  }>(`/events/${eventId}/registrations`, {
    method: 'POST',
    headers: {
      'idempotency-key': idempotencyKey,
    },
    body: JSON.stringify(input),
  })
}

export function addSocialProof(
  participantId: string,
  input: AddSocialProofInput,
) {
  return request<{
    participant: ParticipantProfile
  }>(`/participants/${participantId}/social-proof`, {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function listRegistrations(eventId: string) {
  return request<{
    registrations: Array<
      EventRegistration & { participant?: ParticipantProfile }
    >
  }>(`/events/${eventId}/registrations`)
}
