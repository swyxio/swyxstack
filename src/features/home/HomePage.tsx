import { ArrowUpRight, Terminal } from 'lucide-react'
import { stackItems } from './stackItems'

const commands = ['pnpm dev', 'pnpm build', 'pnpm cf-check', 'pnpm deploy']

export function HomePage() {
  return (
    <main className="min-h-svh overflow-x-hidden bg-[#f4f0e8] text-[#1d1b16]">
      <section className="mx-auto grid min-h-svh w-full max-w-full items-center gap-10 px-5 py-8 sm:px-8 lg:max-w-7xl lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
        <div className="w-[calc(100vw-2.5rem)] min-w-0 max-w-full space-y-8 sm:w-auto">
          <div className="inline-flex items-center gap-2 border border-[#1d1b16]/15 bg-white/55 px-3 py-1.5 text-sm font-medium">
            <span className="h-2 w-2 bg-[#e84d2a]" />
            Cloudflare-ready TanStack Start
          </div>

          <div className="max-w-full space-y-5 lg:max-w-3xl">
            <h1 className="w-[calc(100vw-2.5rem)] max-w-full text-5xl font-black leading-[0.95] tracking-normal text-balance sm:w-auto sm:text-6xl lg:text-7xl">
              Edge app scaffold with a clean Vite core.
            </h1>
            <p className="w-[calc(100vw-2.5rem)] max-w-full text-lg leading-8 text-[#514b40] sm:w-auto sm:max-w-2xl sm:text-xl">
              <span className="block">A small React starter.</span>
              <span className="block">TanStack Start + Tailwind CSS 4.</span>
              <span className="block">Cloudflare Workers.</span>
            </p>
          </div>

          <div className="flex max-w-full flex-wrap gap-3">
            {commands.map((command) => (
              <code
                className="border border-[#1d1b16]/15 bg-[#1d1b16] px-3 py-2 text-sm font-semibold text-[#f8f2e8]"
                key={command}
              >
                {command}
              </code>
            ))}
          </div>
        </div>

        <div className="grid w-[calc(100vw-2.5rem)] min-w-0 max-w-full gap-4 sm:w-auto">
          <div className="min-w-0 max-w-full border border-[#1d1b16] bg-[#fefbf4] p-5 shadow-[10px_10px_0_#1d1b16]">
            <div className="mb-5 flex items-center justify-between border-b border-[#1d1b16]/15 pb-4">
              <div className="flex items-center gap-2 font-bold">
                <Terminal className="h-5 w-5 text-[#087a7a]" />
                Stack Surface
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#e84d2a]" />
            </div>

            <div className="grid gap-3">
              {stackItems.map(({ detail, Icon, name }) => (
                <article
                  className="grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)] gap-3 border border-[#1d1b16]/10 bg-white p-4"
                  key={name}
                >
                  <div className="grid h-9 w-9 place-items-center bg-[#e8d9ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold">{name}</h2>
                    <p className="mt-1 break-words text-sm leading-6 text-[#5f574a]">
                      {detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
