import { createFileRoute } from '@tanstack/react-router'
import {
  apiError,
  apiOk,
  readJson,
  requireString,
} from '#/domain/threadline/http'
import { createEvent, listEvents } from '#/domain/threadline/store'
import type { CreateEventInput } from '#/domain/threadline/types'

export const Route = createFileRoute('/api/v1/events')({
  server: {
    handlers: {
      GET: () => apiOk({ events: listEvents() }),
      POST: async ({ request }) => {
        const body = await readJson<CreateEventInput>(request)
        if (!body) return apiError('invalid_json', 'Request body must be JSON')

        try {
          const event = createEvent({
            title: requireString(body.title, 'title'),
            description: requireString(body.description, 'description'),
            startsAt: requireString(body.startsAt, 'startsAt'),
            endsAt: body.endsAt,
            timezone: body.timezone,
            locationName: body.locationName,
            capacity: body.capacity,
            tags: body.tags,
          })
          return apiOk({ event }, { status: 201 })
        } catch (error) {
          return apiError(
            'validation_error',
            error instanceof Error ? error.message : 'Invalid event payload',
          )
        }
      },
    },
  },
})
