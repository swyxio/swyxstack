import { createFileRoute } from '@tanstack/react-router'
import {
  apiError,
  apiOk,
  readJson,
  requireObject,
} from '#/domain/threadline/http'
import { registerForEvent } from '#/domain/threadline/store'
import type { RegisterForEventInput } from '#/domain/threadline/types'

export const Route = createFileRoute('/api/v1/events/$eventId/rsvp')({
  server: {
    handlers: {
      PUT: async ({ request, params }) => {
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
              source: body.source ?? 'api-rsvp',
            },
            request.headers.get('idempotency-key') ?? undefined,
          )
          if (!result) return apiError('not_found', 'Event not found', 404)
          return apiOk(result)
        } catch (error) {
          return apiError(
            'validation_error',
            error instanceof Error ? error.message : 'Invalid RSVP payload',
          )
        }
      },
    },
  },
})
