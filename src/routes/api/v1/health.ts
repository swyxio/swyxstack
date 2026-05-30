import { createFileRoute } from '@tanstack/react-router'
import { apiOk } from '#/domain/threadline/http'

export const Route = createFileRoute('/api/v1/health')({
  server: {
    handlers: {
      GET: () =>
        apiOk({
          service: 'threadline',
          status: 'ok',
          version: '0.1.0',
          time: new Date().toISOString(),
        }),
    },
  },
})
