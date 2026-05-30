import { createFileRoute } from '@tanstack/react-router'
import { apiError, apiOk, readJson } from '#/domain/threadline/http'
import { addSocialProof } from '#/domain/threadline/store'
import type { AddSocialProofInput } from '#/domain/threadline/types'

export const Route = createFileRoute(
  '/api/v1/participants/$participantId/social-proof',
)({
  server: {
    handlers: {
      POST: async ({ request, params }) => {
        const body = await readJson<AddSocialProofInput>(request)
        if (!body) return apiError('invalid_json', 'Request body must be JSON')
        if (!body.kind || !body.label) {
          return apiError(
            'validation_error',
            'kind and label are required for social proof',
          )
        }

        const result = addSocialProof(params.participantId, {
          kind: body.kind,
          label: body.label,
          url: body.url,
          issuer: body.issuer,
          confidence: body.confidence,
        })
        if (!result) {
          return apiError('not_found', 'Participant not found', 404)
        }
        return apiOk(result, { status: 201 })
      },
    },
  },
})
