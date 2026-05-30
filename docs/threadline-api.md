# Threadline Headless Event API

Threadline is a headless event registration and coordination service for
agent-built frontends. It exposes stable REST endpoints, response envelopes,
idempotent registration writes, singular participant identities, and social
proof enrichment across events.

## Local Endpoints

- `GET /api/v1/health`
- `GET /api/v1/openapi.json`
- `GET /api/v1/skill.md`
- `GET /api/v1/events`
- `POST /api/v1/events`
- `GET /api/v1/events/{eventIdOrSlug}`
- `PUT /api/v1/events/{eventIdOrSlug}/rsvp`
- `GET /api/v1/events/{eventIdOrSlug}/registrations`
- `POST /api/v1/events/{eventIdOrSlug}/registrations`
- `POST /api/v1/participants/resolve`
- `POST /api/v1/participants/identify`
- `GET /api/v1/participants/{participantId}`
- `POST /api/v1/participants/{participantId}/social-proof`
- `GET /api/v1/audit`

## Agent Flow

1. Discover events with `GET /events`.
2. Resolve or create a participant with `POST /participants/resolve`.
3. RSVP with `PUT /events/{eventId}/rsvp` or register with
   `POST /events/{eventId}/registrations`.
4. Use `Idempotency-Key` for retries.
5. Enrich the participant with `POST /participants/{participantId}/social-proof`.

All JSON responses use `{ ok, data, requestId }` or `{ ok, error, requestId }`.
