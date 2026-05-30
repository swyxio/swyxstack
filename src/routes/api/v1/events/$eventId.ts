import { createFileRoute } from '@tanstack/react-router'
import { apiError, apiOk } from '#/domain/threadline/http'
import { getEvent } from '#/domain/threadline/store'

export const Route = createFileRoute('/api/v1/events/$eventId')({
  server: {
    handlers: {
      GET: ({ params }) => {
        const event = getEvent(params.eventId)
        if (!event) return apiError('not_found', 'Event not found', 404)
        return apiOk({ event })
      },
    },
  },
})
