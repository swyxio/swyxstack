import type {
  EventRecord,
  EventRegistration,
  ParticipantProfile,
} from './types'

const now = '2026-05-30T20:00:00.000Z'

export const seededParticipants: ParticipantProfile[] = [
  {
    id: 'ptc_maya_chen',
    displayName: 'Maya Chen',
    headline: 'Founder building agent-native community tooling',
    bio: 'Runs small, high-trust founder dinners and wants clean event APIs.',
    location: 'San Francisco',
    identities: [
      {
        provider: 'email',
        value: 'maya@example.com',
        verifiedAt: now,
      },
      {
        provider: 'github',
        value: 'maya-builds',
        verifiedAt: now,
      },
    ],
    socialProof: [
      {
        id: 'spf_maya_agent_hack',
        kind: 'community',
        label: 'Hosted 4 agent builder salons',
        issuer: 'Threadline seed',
        confidence: 0.92,
        createdAt: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  },
]

export const seededEvents: EventRecord[] = [
  {
    id: 'evt_agent_founders_breakfast',
    slug: 'agent-founders-breakfast',
    title: 'Agent Founders Breakfast',
    description:
      'A high-signal breakfast for builders shipping agent-native products.',
    status: 'published',
    startsAt: '2026-06-18T16:30:00.000Z',
    endsAt: '2026-06-18T18:00:00.000Z',
    timezone: 'America/Los_Angeles',
    locationName: 'Hayes Valley, San Francisco',
    capacity: 42,
    tags: ['agents', 'founders', 'breakfast'],
    sessions: [
      {
        id: 'ses_open_table',
        title: 'Open table intros',
        startsAt: '2026-06-18T16:45:00.000Z',
        endsAt: '2026-06-18T17:15:00.000Z',
      },
      {
        id: 'ses_coordination_api',
        title: 'Coordination APIs lightning round',
        startsAt: '2026-06-18T17:20:00.000Z',
        endsAt: '2026-06-18T17:50:00.000Z',
      },
    ],
    createdAt: now,
    updatedAt: now,
  },
]

export const seededRegistrations: EventRegistration[] = [
  {
    id: 'reg_maya_breakfast',
    eventId: 'evt_agent_founders_breakfast',
    participantId: 'ptc_maya_chen',
    status: 'going',
    answers: {
      goal: 'Find distribution-minded technical founders.',
    },
    source: 'seed',
    createdAt: now,
    updatedAt: now,
  },
]
