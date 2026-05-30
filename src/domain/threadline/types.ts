export type ParticipantIdentityProvider =
  | 'email'
  | 'phone'
  | 'github'
  | 'linkedin'
  | 'x'
  | 'website'

export type EventStatus = 'draft' | 'published' | 'archived'
export type RegistrationStatus = 'invited' | 'going' | 'waitlisted' | 'declined'
export type SocialProofKind =
  | 'employment'
  | 'project'
  | 'community'
  | 'credential'
  | 'speaker'

export interface ParticipantIdentity {
  provider: ParticipantIdentityProvider
  value: string
  verifiedAt?: string
}

export interface SocialProof {
  id: string
  kind: SocialProofKind
  label: string
  url?: string
  issuer?: string
  confidence: number
  createdAt: string
}

export interface ParticipantProfile {
  id: string
  displayName: string
  headline?: string
  bio?: string
  location?: string
  identities: ParticipantIdentity[]
  socialProof: SocialProof[]
  createdAt: string
  updatedAt: string
}

export interface EventSession {
  id: string
  title: string
  startsAt: string
  endsAt?: string
  locationName?: string
  capacity?: number
}

export interface EventRecord {
  id: string
  slug: string
  title: string
  description: string
  status: EventStatus
  startsAt: string
  endsAt?: string
  timezone: string
  locationName?: string
  capacity: number
  tags: string[]
  sessions: EventSession[]
  createdAt: string
  updatedAt: string
}

export interface EventRegistration {
  id: string
  eventId: string
  participantId: string
  status: RegistrationStatus
  answers: Record<string, string>
  source: string
  checkedInAt?: string
  createdAt: string
  updatedAt: string
}

export interface AuditEntry {
  id: string
  action: string
  actor: string
  resourceType: 'event' | 'participant' | 'registration' | 'social_proof'
  resourceId: string
  metadata: Record<string, string | number | boolean>
  createdAt: string
}

export interface ResolveParticipantInput {
  identity: ParticipantIdentity
  displayName?: string
  headline?: string
}

export interface CreateEventInput {
  title: string
  description: string
  startsAt: string
  endsAt?: string
  timezone?: string
  locationName?: string
  capacity?: number
  tags?: string[]
}

export interface RegisterForEventInput {
  identity: ParticipantIdentity
  displayName?: string
  headline?: string
  answers?: Record<string, string>
  status?: RegistrationStatus
  source?: string
}

export interface AddSocialProofInput {
  kind: SocialProofKind
  label: string
  url?: string
  issuer?: string
  confidence?: number
}
