import { createFileRoute } from '@tanstack/react-router'
import { apiOk } from '#/domain/threadline/http'
import { openApiDocument } from '#/domain/threadline/openapi'

export const Route = createFileRoute('/api/v1/openapi.json')({
  server: {
    handlers: {
      GET: () => apiOk(openApiDocument),
    },
  },
})
