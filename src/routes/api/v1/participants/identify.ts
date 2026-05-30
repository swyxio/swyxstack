import { createFileRoute } from '@tanstack/react-router'
import {
  apiError,
  apiOk,
  readJson,
  requireObject,
} from '#/domain/threadline/http'
import { resolveParticipant } from '#/domain/threadline/store'
import type { ResolveParticipantInput } from '#/domain/threadline/types'

export const Route = createFileRoute('/api/v1/participants/identify')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await readJson<ResolveParticipantInput>(request)
        if (!body) return apiError('invalid_json', 'Request body must be JSON')

        try {
          const identity = requireObject(body.identity, 'identity')
          const participant = resolveParticipant({
            identity: {
              provider:
                identity.provider as ResolveParticipantInput['identity']['provider'],
              value: String(identity.value ?? ''),
            },
            displayName: body.displayName,
            headline: body.headline,
          })
          return apiOk({ participant })
        } catch (error) {
          return apiError(
            'validation_error',
            error instanceof Error
              ? error.message
              : 'Invalid participant payload',
          )
        }
      },
    },
  },
})
