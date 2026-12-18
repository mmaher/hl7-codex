import { Link, createFileRoute } from '@tanstack/react-router'
import { getUseCases } from '#/lib/content'
import { STAGE_LABELS } from '#/components/format'

export const Route = createFileRoute('/use-cases/')({
  loader: () => getUseCases(),
  head: () => ({ meta: [{ title: 'Use Cases | CodeX' }] }),
  component: UseCasesIndex,
})

function UseCasesIndex() {
  const useCases = Route.useLoaderData()
  const stages = (['execution', 'planning', 'discovery'] as const).map((stage) => ({
    stage,
    items: useCases.filter((uc) => uc.stage === stage),
  }))

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">Use Cases</h1>
      {stages.map(({ stage, items }) => (
        <section key={stage} id={stage} className="mt-10">
          <h2 className="text-xl font-semibold">
            {STAGE_LABELS[stage]} <span className="text-slate-400">({items.length})</span>
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {items.map((uc) => (
              <Link
                key={uc.documentId}
                to="/use-cases/$slug"
                params={{ slug: uc.slug }}
                className="rounded-lg border border-slate-200 bg-white p-5 hover:border-slate-400"
              >
                <h3 className="text-lg font-semibold">{uc.title}</h3>
                {uc.summary && <p className="mt-2 text-sm text-slate-600">{uc.summary}</p>}
              </Link>
            ))}
            {items.length === 0 && <p className="text-sm text-slate-500">None yet.</p>}
          </div>
        </section>
      ))}
    </main>
  )
}
