export interface ApiEnvelope<T> {
  ok: true
  data: T
  requestId: string
}

export interface ApiErrorEnvelope {
  ok: false
  error: {
    code: string
    message: string
  }
  requestId: string
}

export function requestId() {
  return crypto.randomUUID()
}

export function apiOk<T>(data: T, init?: ResponseInit) {
  const id = requestId()
  return Response.json(
    {
      ok: true,
      data,
      requestId: id,
    } satisfies ApiEnvelope<T>,
    {
      ...init,
      headers: {
        'x-request-id': id,
        ...init?.headers,
      },
    },
  )
}

export function apiError(code: string, message: string, status = 400) {
  const id = requestId()
  return Response.json(
    {
      ok: false,
      error: { code, message },
      requestId: id,
    } satisfies ApiErrorEnvelope,
    {
      status,
      headers: {
        'x-request-id': id,
      },
    },
  )
}

export async function readJson<T>(request: Request) {
  try {
    const body: Partial<T> = await request.json()
    return body
  } catch {
    return undefined
  }
}

export function requireString(value: unknown, field: string) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`${field} is required`)
  }
  return value
}

export function requireObject<T extends Record<string, unknown>>(
  value: unknown,
  field: string,
) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${field} must be an object`)
  }
  return value as T
}
