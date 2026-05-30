import { createFileRoute } from '@tanstack/react-router'
import { ThreadlineDemo } from '#/features/threadline/ThreadlineDemo'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return <ThreadlineDemo />
}
