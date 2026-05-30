import { createFileRoute } from '@tanstack/react-router'
import { agentGuide } from '#/domain/threadline/openapi'

export const Route = createFileRoute('/api/v1/skill.md')({
  server: {
    handlers: {
      GET: () =>
        new Response(agentGuide, {
          headers: {
            'content-type': 'text/markdown; charset=utf-8',
          },
        }),
    },
  },
})
