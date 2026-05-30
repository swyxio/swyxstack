# Threadline

Threadline is a production-shaped headless event registration and coordination
platform for agent-built frontends. It is a small Cloudflare Workers +
TanStack Start app with documented REST endpoints, stable response envelopes,
idempotent registration writes, participant identity continuity, social proof
enrichment, and a demo frontend that calls the same `/api/v1` API.

# Getting Started

To run this application:

```bash
pnpm install
pnpm dev
```

Open `http://127.0.0.1:3000` for the demo app.

# Building For Production

To build this application for production:

```bash
pnpm build
```

To validate the Cloudflare Worker config without deploying:

```bash
pnpm cf-check
```

## Testing

This project uses [Vitest](https://vitest.dev/) for testing. You can run the tests with:

```bash
pnpm test
```

## Headless API

Local API docs:

- `GET /api/v1/health`
- `GET /api/v1/openapi.json`
- `GET /api/v1/skill.md`
- `GET /api/v1/events`
- `POST /api/v1/events`
- `GET /api/v1/events/{eventIdOrSlug}`
- `GET /api/v1/events/{eventIdOrSlug}/registrations`
- `POST /api/v1/events/{eventIdOrSlug}/registrations`
- `POST /api/v1/participants/resolve`
- `GET /api/v1/participants/{participantId}`
- `POST /api/v1/participants/{participantId}/social-proof`
- `GET /api/v1/audit`

See `docs/threadline-api.md` for the agent flow and request shapes.

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

## Linting & Formatting

This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
pnpm lint
pnpm format
pnpm check
```

## Deploy to Cloudflare Workers

This project uses the Cloudflare Vite plugin (configured in `vite.config.ts`) and `wrangler.jsonc`:

1. Authenticate: `pnpm exec wrangler login`
2. Check the active account: `pnpm exec wrangler whoami`
3. Generate Worker environment types after config changes: `pnpm cf-typegen`
4. Deploy: `pnpm deploy`

For production env vars, run `pnpm exec wrangler secret put MY_VAR` for each secret. Local-only secrets can go in `.dev.vars`; keep `.dev.vars.example` as a template. Public non-secret vars go in `wrangler.jsonc` under `vars`.

KV, D1, R2, and Durable Object bindings are configured in `wrangler.jsonc` — see https://developers.cloudflare.com/workers/wrangler/configuration/.

## Architecture

- `src/domain/threadline`: contracts, seeded state, repository actions, API
  envelopes, OpenAPI, and focused tests.
- `src/routes/api/v1`: explicit TanStack Start server routes.
- `src/features/threadline`: demo frontend and API client pointed at `/api/v1`.
