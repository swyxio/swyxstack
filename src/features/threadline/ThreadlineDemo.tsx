import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  BadgeCheck,
  CalendarDays,
  Database,
  FileJson2,
  KeyRound,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import type {
  EventRecord,
  EventRegistration,
  ParticipantProfile,
} from '#/domain/threadline/types'
import {
  addSocialProof,
  listEvents,
  listRegistrations,
  registerForEvent,
  resolveParticipant,
} from './apiClient'

interface DemoState {
  event?: EventRecord
  participant?: ParticipantProfile
  registration?: EventRegistration
  registrations: Array<EventRegistration & { participant?: ParticipantProfile }>
  error?: string
  loading: boolean
}

const defaultForm = {
  displayName: 'Swyx Demo Agent',
  email: 'agent.frontend@example.com',
  headline: 'Agent-generated event frontend operator',
  goal: 'Register once, carry identity forward, and enrich profile trust.',
}

export function ThreadlineDemo() {
  const [state, setState] = useState<DemoState>({
    registrations: [],
    loading: true,
  })
  const [form, setForm] = useState(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function load() {
      try {
        const { events } = await listEvents()
        const event = events[0]
        const registrations = (await listRegistrations(event.id)).registrations
        if (isMounted) {
          setState({ event, registrations, loading: false })
        }
      } catch (error) {
        if (isMounted) {
          setState({
            registrations: [],
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to load',
          })
        }
      }
    }

    void load()
    return () => {
      isMounted = false
    }
  }, [])

  const eventTime = useMemo(() => {
    if (!state.event) return 'Loading event'
    return new Intl.DateTimeFormat('en', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: state.event.timezone,
    }).format(new Date(state.event.startsAt))
  }, [state.event])

  async function submitRegistration() {
    if (!state.event) return
    setIsSubmitting(true)
    setState((current) => ({ ...current, error: undefined }))

    try {
      const { participant } = await resolveParticipant({
        identity: { provider: 'email', value: form.email },
        displayName: form.displayName,
        headline: form.headline,
      })
      const result = await registerForEvent(
        state.event.id,
        {
          identity: { provider: 'email', value: form.email },
          displayName: form.displayName,
          headline: form.headline,
          answers: { goal: form.goal },
          source: 'threadline-demo',
        },
        `demo-${form.email.toLowerCase()}`,
      )
      const enriched = await addSocialProof(participant.id, {
        kind: 'project',
        label: 'Registered through an agent-built frontend',
        issuer: 'Threadline demo',
        confidence: 0.82,
      })
      const registrations = (await listRegistrations(state.event.id))
        .registrations

      setState({
        event: result.event,
        participant: enriched.participant,
        registration: result.registration,
        registrations,
        loading: false,
      })
    } catch (error) {
      setState((current) => ({
        ...current,
        error: error instanceof Error ? error.message : 'Registration failed',
      }))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-svh overflow-x-hidden bg-[#10130f] text-[#f2efe2]">
      <section className="mx-auto grid min-h-svh w-full max-w-full gap-8 px-5 py-6 sm:px-8 lg:max-w-7xl lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div className="flex w-[calc(100vw-2.5rem)] min-w-0 max-w-full flex-col justify-between gap-8 py-6 sm:w-auto">
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 border border-[#f2efe2]/15 bg-[#f2efe2]/5 px-3 py-1.5 text-sm font-semibold text-[#bdf27a]">
              <Database className="h-4 w-4" />
              Threadline headless events
            </div>

            <div className="space-y-5">
              <h1 className="w-[calc(100vw-2.5rem)] max-w-full text-4xl font-black leading-[0.94] tracking-normal sm:w-auto sm:text-6xl lg:max-w-3xl lg:text-7xl">
                API-first events. Frontends optional.
              </h1>
              <p className="w-[calc(100vw-2.5rem)] max-w-full text-lg leading-8 text-[#d7d0bb] sm:w-auto lg:max-w-2xl">
                <span className="block">Stateful event APIs for agents.</span>
                <span className="block">Identity, RSVP, audit, and proof.</span>
                <span className="block">Render it anywhere.</span>
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <Stat icon={<FileJson2 />} label="OpenAPI" value="/api/v1" />
              <Stat icon={<KeyRound />} label="Retry safe" value="Idempotent" />
              <Stat icon={<UsersRound />} label="Identity" value="Singular" />
            </div>
          </div>

          <div className="grid w-[calc(100vw-2.5rem)] max-w-full gap-3 text-sm text-[#d7d0bb] sm:w-auto">
            <ApiLine method="GET" path="/api/v1/events" />
            <ApiLine method="POST" path="/api/v1/participants/resolve" />
            <ApiLine
              method="POST"
              path="/api/v1/events/{eventId}/registrations"
            />
            <ApiLine
              method="POST"
              path="/api/v1/participants/{participantId}/social-proof"
            />
          </div>
        </div>

        <div className="grid min-w-0 max-w-full content-center gap-4 py-6">
          <div className="min-w-0 max-w-full border border-[#f2efe2]/20 bg-[#f8f1df] p-5 text-[#161611] shadow-[12px_12px_0_#bdf27a]">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#161611]/15 pb-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#6b6a57]">
                  Demo app consuming the API
                </p>
                <h2 className="mt-2 text-3xl font-black">
                  {state.event?.title ?? 'Loading event'}
                </h2>
              </div>
              <div className="flex items-center gap-2 bg-[#161611] px-3 py-2 text-sm font-bold text-[#f8f1df]">
                <CalendarDays className="h-4 w-4" />
                {eventTime}
              </div>
            </div>

            <div className="grid min-w-0 gap-5 lg:grid-cols-[1fr_0.85fr]">
              <div className="min-w-0 space-y-4">
                <p className="leading-7 text-[#4e493d]">
                  {state.event?.description}
                </p>
                <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                  <Input
                    label="Display name"
                    value={form.displayName}
                    onChange={(displayName) =>
                      setForm((current) => ({ ...current, displayName }))
                    }
                  />
                  <Input
                    label="Email identity"
                    value={form.email}
                    onChange={(email) =>
                      setForm((current) => ({ ...current, email }))
                    }
                  />
                  <Input
                    label="Headline"
                    value={form.headline}
                    onChange={(headline) =>
                      setForm((current) => ({ ...current, headline }))
                    }
                  />
                  <Input
                    label="Registration goal"
                    value={form.goal}
                    onChange={(goal) =>
                      setForm((current) => ({ ...current, goal }))
                    }
                  />
                </div>

                <button
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#db3b20] px-4 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#bdf27a] hover:text-[#10130f] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  disabled={isSubmitting || state.loading}
                  onClick={() => void submitRegistration()}
                  type="button"
                >
                  <Sparkles className="h-4 w-4" />
                  {isSubmitting ? 'Calling API...' : 'Register through API'}
                </button>

                {state.error ? (
                  <p className="border border-[#db3b20] bg-[#db3b20]/10 p-3 text-sm font-semibold text-[#8d2415]">
                    {state.error}
                  </p>
                ) : null}
              </div>

              <div className="grid min-w-0 gap-3">
                <StatusPanel
                  participant={state.participant}
                  registration={state.registration}
                />
                <div className="border border-[#161611]/15 bg-white p-4">
                  <div className="mb-3 flex items-center gap-2 font-black">
                    <Activity className="h-4 w-4 text-[#087a7a]" />
                    Live registrations
                  </div>
                  <div className="grid gap-2">
                    {state.registrations.slice(0, 5).map((registration) => (
                      <div
                        className="flex items-center justify-between gap-3 border border-[#161611]/10 px-3 py-2 text-sm"
                        key={registration.id}
                      >
                        <span className="font-bold">
                          {registration.participant?.displayName ??
                            registration.participantId}
                        </span>
                        <span className="bg-[#bdf27a] px-2 py-1 text-xs font-black uppercase">
                          {registration.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="border border-[#f2efe2]/15 bg-[#f2efe2]/5 p-4">
      <div className="mb-4 h-5 w-5 text-[#db3b20]">{icon}</div>
      <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#928c7a]">
        {label}
      </div>
      <div className="mt-1 text-xl font-black">{value}</div>
    </div>
  )
}

function ApiLine({ method, path }: { method: string; path: string }) {
  return (
    <div className="flex w-full min-w-0 max-w-full items-center gap-3 border border-[#f2efe2]/10 bg-black/20 px-3 py-2 font-mono">
      <span className="w-12 shrink-0 text-[#bdf27a]">{method}</span>
      <span className="min-w-0 truncate">{path}</span>
    </div>
  )
}

function Input({
  label,
  onChange,
  value,
}: {
  label: string
  onChange: (value: string) => void
  value: string
}) {
  return (
    <label className="grid min-w-0 gap-1 text-sm font-bold">
      {label}
      <input
        className="min-w-0 border border-[#161611]/15 bg-white px-3 py-2 font-medium outline-none transition focus:border-[#087a7a] focus:ring-2 focus:ring-[#087a7a]/20"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
    </label>
  )
}

function StatusPanel({
  participant,
  registration,
}: {
  participant?: ParticipantProfile
  registration?: EventRegistration
}) {
  return (
    <div className="border border-[#161611]/15 bg-white p-4">
      <div className="mb-3 flex items-center gap-2 font-black">
        <BadgeCheck className="h-4 w-4 text-[#087a7a]" />
        Identity continuity
      </div>
      {participant && registration ? (
        <div className="space-y-2 text-sm leading-6 text-[#4e493d]">
          <p>
            <strong className="text-[#161611]">
              {participant.displayName}
            </strong>{' '}
            is now tied to participant id{' '}
            <code className="bg-[#f4f0e8] px-1 font-mono">
              {participant.id}
            </code>
            .
          </p>
          <p>
            RSVP{' '}
            <code className="bg-[#f4f0e8] px-1 font-mono">
              {registration.id}
            </code>{' '}
            is {registration.status}.
          </p>
          <p>{participant.socialProof.length} social proof signal(s) stored.</p>
        </div>
      ) : (
        <p className="text-sm leading-6 text-[#4e493d]">
          Submit the form to resolve identity, register, and enrich the same
          participant profile.
        </p>
      )}
    </div>
  )
}
