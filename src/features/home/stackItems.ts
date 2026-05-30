import { Cloud, Code2, Route, Sparkles } from 'lucide-react'

export const stackItems = [
  {
    name: 'Vite 8',
    detail: 'Fast dev, builds, and plugins.',
    Icon: Code2,
  },
  {
    name: 'TanStack Start',
    detail: 'Full-document SSR and file routes.',
    Icon: Route,
  },
  {
    name: 'Tailwind CSS 4',
    detail: 'Native Vite plugin. One CSS import.',
    Icon: Sparkles,
  },
  {
    name: 'Cloudflare Workers',
    detail: 'Edge SSR with Wrangler deploys.',
    Icon: Cloud,
  },
] as const
