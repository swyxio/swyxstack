import { describe, expect, it, beforeEach } from 'vitest'
import {
  addSocialProof,
  registerForEvent,
  resetThreadlineStateForTests,
  resolveParticipant,
} from './store'

describe('Threadline store', () => {
  beforeEach(() => resetThreadlineStateForTests())

  it('keeps a singular participant across repeated identity resolution', () => {
    const first = resolveParticipant({
      identity: { provider: 'email', value: 'Agent@Example.com' },
      displayName: 'Agent Builder',
    })
    const second = resolveParticipant({
      identity: { provider: 'email', value: 'agent@example.com' },
      headline: 'Builds registration agents',
    })

    expect(second.id).toBe(first.id)
    expect(second.displayName).toBe('Agent Builder')
    expect(second.headline).toBe('Builds registration agents')
  })

  it('registers idempotently and can enrich social proof', () => {
    const result = registerForEvent(
      'agent-founders-breakfast',
      {
        identity: { provider: 'email', value: 'guest@example.com' },
        displayName: 'Guest Builder',
        answers: { goal: 'Meet collaborators' },
      },
      'retry-safe-key',
    )
    const replay = registerForEvent(
      'agent-founders-breakfast',
      {
        identity: { provider: 'email', value: 'guest@example.com' },
        displayName: 'Guest Builder',
      },
      'retry-safe-key',
    )

    expect(replay).toEqual(result)
    expect(result?.participant.displayName).toBe('Guest Builder')

    const participantId = result?.participant.id ?? ''
    const enriched = addSocialProof(participantId, {
      kind: 'project',
      label: 'Built an RSVP agent',
      confidence: 0.88,
    })

    expect(enriched?.participant.socialProof[0]?.label).toBe(
      'Built an RSVP agent',
    )
  })
})
