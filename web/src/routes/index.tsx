import { Link, createFileRoute } from '@tanstack/react-router'
import { getHomePage } from '#/lib/content'
import { Blocks } from '#/components/Blocks'
import { STAGE_LABELS, formatDate } from '#/components/format'

export const Route = createFileRoute('/')({
  loader: () => getHomePage(),
  component: Home,
})

function Home() {
  const { home, posts, useCases } = Route.useLoaderData()
  const stageCounts = (['discovery', 'planning', 'execution'] as const).map((stage) => ({
    stage,
    count: useCases.filter((uc) => uc.stage === stage).length,
  }))

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <section>
        <h1 className="text-4xl font-bold">{home?.heroTitle ?? 'CodeX'}</h1>
        {home?.heroSubtitle && <p className="mt-4 max-w-3xl text-lg text-slate-600">{home.heroSubtitle}</p>}
        <div className="mt-6">
          <Blocks content={home?.intro} />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Use cases</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {stageCounts.map(({ stage, count }) => (
            <Link
              key={stage}
              to="/use-cases"
              hash={stage}
              className="rounded-lg border border-slate-200 bg-white p-5 hover:border-slate-400"
            >
              <div className="text-3xl font-bold">{count}</div>
              <div className="text-slate-600">{STAGE_LABELS[stage]}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-semibold">Latest news</h2>
          <Link to="/news" className="text-sm text-blue-700 underline">
            All news
          </Link>
        </div>
        <ul className="mt-4 space-y-4">
          {posts.map((post) => (
            <li key={post.documentId} className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="text-xs uppercase tracking-wide text-slate-500">
                {post.category} · {formatDate(post.publishedDate)}
              </div>
              <Link to="/news/$slug" params={{ slug: post.slug }} className="mt-1 block text-lg font-semibold hover:underline">
                {post.title}
              </Link>
              {post.summary && <p className="mt-1 text-slate-600">{post.summary}</p>}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
