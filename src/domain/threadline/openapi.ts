export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Threadline Headless Events API',
    version: '0.1.0',
    description:
      'Agent-friendly event registration, coordination, participant identity, and social proof APIs.',
  },
  servers: [{ url: '/api/v1' }],
  paths: {
    '/health': {
      get: {
        summary: 'Health check',
        responses: { '200': { description: 'Service is alive' } },
      },
    },
    '/events': {
      get: {
        summary: 'List events',
        responses: { '200': { description: 'Events envelope' } },
      },
      post: {
        summary: 'Create a published event',
        responses: { '200': { description: 'Created event envelope' } },
      },
    },
    '/events/{eventId}': {
      get: {
        summary: 'Fetch an event by id or slug',
        parameters: [{ name: 'eventId', in: 'path', required: true }],
        responses: { '200': { description: 'Event envelope' } },
      },
    },
    '/events/{eventId}/registrations': {
      get: {
        summary: 'List registrations with participant profiles',
        parameters: [{ name: 'eventId', in: 'path', required: true }],
        responses: { '200': { description: 'Registration list envelope' } },
      },
      post: {
        summary: 'Register or update a participant for an event',
        parameters: [
          { name: 'eventId', in: 'path', required: true },
          {
            name: 'Idempotency-Key',
            in: 'header',
            required: false,
          },
        ],
        responses: { '200': { description: 'Registration result envelope' } },
      },
    },
    '/participants/resolve': {
      post: {
        summary: 'Resolve or create a singular participant identity',
        responses: { '200': { description: 'Participant envelope' } },
      },
    },
    '/participants/identify': {
      post: {
        summary: 'Alias for resolving or creating a participant identity',
        responses: { '200': { description: 'Participant envelope' } },
      },
    },
    '/events/{eventId}/rsvp': {
      put: {
        summary: 'Create or update the caller RSVP for an event',
        parameters: [
          { name: 'eventId', in: 'path', required: true },
          {
            name: 'Idempotency-Key',
            in: 'header',
            required: false,
          },
        ],
        responses: { '200': { description: 'RSVP result envelope' } },
      },
    },
    '/participants/{participantId}': {
      get: {
        summary: 'Fetch a participant profile',
        parameters: [{ name: 'participantId', in: 'path', required: true }],
        responses: { '200': { description: 'Participant envelope' } },
      },
    },
    '/participants/{participantId}/social-proof': {
      post: {
        summary: 'Add social proof to a participant profile',
        parameters: [{ name: 'participantId', in: 'path', required: true }],
        responses: { '200': { description: 'Social proof result envelope' } },
      },
    },
    '/audit': {
      get: {
        summary: 'Recent mutation audit entries',
        responses: { '200': { description: 'Audit envelope' } },
      },
    },
    '/skill.md': {
      get: {
        summary: 'Agent guide for building on Threadline',
        responses: { '200': { description: 'Markdown guide' } },
      },
    },
  },
}

export const agentGuide = `# Threadline Agent Guide

Threadline is a headless event platform for agent-built frontends.

Base URL: /api/v1

Principles:
- Prefer stable ids, but every event can also be fetched by slug.
- Mutations return envelopes with requestId for logs and support tickets.
- Use Idempotency-Key on registration writes when an agent may retry.
- Resolve participants by identity before personalization.
- Add social proof to enrich a participant profile across future events.

Useful flow:
1. GET /events
2. POST /participants/resolve
3. PUT /events/{eventId}/rsvp or POST /events/{eventId}/registrations
4. POST /participants/{participantId}/social-proof
5. GET /events/{eventId}/registrations

All JSON responses use:

\`\`\`json
{ "ok": true, "data": {}, "requestId": "uuid" }
\`\`\`
`
