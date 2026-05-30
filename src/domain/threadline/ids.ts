const slugSafe = /[^a-z0-9]+/g

export function createSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(slugSafe, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)
}

export function createId(prefix: string) {
  return `${prefix}_${crypto.randomUUID().replaceAll('-', '').slice(0, 18)}`
}

export function normalizeIdentityValue(value: string) {
  return value.trim().toLowerCase()
}

export function identityKey(provider: string, value: string) {
  return `${provider}:${normalizeIdentityValue(value)}`
}
