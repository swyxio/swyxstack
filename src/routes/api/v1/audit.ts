import { createFileRoute } from '@tanstack/react-router'
import { apiOk } from '#/domain/threadline/http'
import { listAuditEntries } from '#/domain/threadline/store'

export const Route = createFileRoute('/api/v1/audit')({
  server: {
    handlers: {
      GET: () => apiOk({ audit: listAuditEntries() }),
    },
  },
})
