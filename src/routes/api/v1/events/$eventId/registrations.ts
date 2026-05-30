import { createFileRoute } from '@tanstack/react-router'
import {
  apiError,
  apiOk,
  readJson,
  requireObject,
} from '#/domain/threadline/http'
import {
  listEventRegistrations,
  registerForEvent,
} from '#/domain/threadline/store'
import type { RegisterForEventInput } from '#/domain/threadline/types'

export const Route = createFileRoute('/api/v1/events/$eventId/registrations')({
  server: {
    handlers: {
      GET: ({ params }) => {
        const registrations = listEventRegistrations(params.eventId)
        if (!registrations) return apiError('not_found', 'Event not found', 404)
        return apiOk({ registrations })
      },
      POST: async ({ request, params }) => {
        const body = await readJson<RegisterForEventInput>(request)
        if (!body) return apiError('invalid_json', 'Request body must be JSON')

        try {
          const identity = requireObject(body.identity, 'identity')
          const result = registerForEvent(
            params.eventId,
            {
              identity: {
                provider:
                  identity.provider as RegisterForEventInput['identity']['provider'],
                value: String(identity.value ?? ''),
              },
              displayName: body.displayName,
              headline: body.headline,
              answers: body.answers,
              status: body.status,
              source: body.source ?? 'demo-app',
            },
            request.headers.get('idempotency-key') ?? undefined,
          )
          if (!result) return apiError('not_found', 'Event not found', 404)
          return apiOk(result, { status: 201 })
        } catch (error) {
          return apiError(
            'validation_error',
            error instanceof Error
              ? error.message
              : 'Invalid registration payload',
          )
        }
      },
    },
  },
})
