import { describe, expect, it } from 'vitest'
import { stackItems } from './stackItems'

describe('stackItems', () => {
  it('documents the four configured starter layers', () => {
    expect(stackItems.map((item) => item.name)).toEqual([
      'Vite 8',
      'TanStack Start',
      'Tailwind CSS 4',
      'Cloudflare Workers',
    ])
  })
})
