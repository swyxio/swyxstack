import { createFileRoute } from '@tanstack/react-router'
import { apiError, apiOk } from '#/domain/threadline/http'
import { getParticipant } from '#/domain/threadline/store'

export const Route = createFileRoute('/api/v1/participants/$participantId')({
  server: {
    handlers: {
      GET: ({ params }) => {
        const participant = getParticipant(params.participantId)
        if (!participant) {
          return apiError('not_found', 'Participant not found', 404)
        }
        return apiOk({ participant })
      },
    },
  },
})
