import { Link, createFileRoute } from '@tanstack/react-router'
import { getUseCase } from '#/lib/content'
import { Blocks } from '#/components/Blocks'
import { STAGE_LABELS } from '#/components/format'

export const Route = createFileRoute('/use-cases/$slug')({
  loader: ({ params }) => getUseCase({ data: params.slug }),
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'Use Case'} | CodeX` }] }),
  component: UseCasePage,
})

function UseCasePage() {
  const uc = Route.useLoaderData()
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link to="/use-cases" className="text-sm text-blue-700 underline">
        ← All use cases
      </Link>
      <div className="mt-6 text-xs uppercase tracking-wide text-slate-500">{STAGE_LABELS[uc.stage]}</div>
      <h1 className="mt-2 text-4xl font-bold">{uc.title}</h1>
      {uc.summary && <p className="mt-4 text-lg text-slate-600">{uc.summary}</p>}
      <div className="mt-8">
        <Blocks content={uc.body} />
      </div>
      {uc.resources && uc.resources.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Resources</h2>
          <ul className="mt-3 list-disc pl-5">
            {uc.resources.map((r) => (
              <li key={r.documentId}>
                {r.url ? (
                  <a href={r.url} className="text-blue-700 underline" target="_blank" rel="noreferrer">
                    {r.title}
                  </a>
                ) : (
                  r.title
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {uc.confluenceUrl && (
        <a href={uc.confluenceUrl} className="mt-8 inline-block text-blue-700 underline" target="_blank" rel="noreferrer">
          Project page on Confluence →
        </a>
      )}
    </main>
  )
}
