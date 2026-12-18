import { Link, createFileRoute } from '@tanstack/react-router'
import { getPosts } from '#/lib/content'
import { formatDate } from '#/components/format'

export const Route = createFileRoute('/news/')({
  loader: () => getPosts(),
  head: () => ({ meta: [{ title: 'News | CodeX' }] }),
  component: NewsIndex,
})

function NewsIndex() {
  const posts = Route.useLoaderData()
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">News</h1>
      <ul className="mt-8 space-y-6">
        {posts.map((post) => (
          <li key={post.documentId} className="flex gap-5 rounded-lg border border-slate-200 bg-white p-5">
            {post.cover && (
              <img
                src={post.cover.url}
                alt={post.cover.alternativeText ?? ''}
                className="h-24 w-36 flex-none rounded object-cover"
              />
            )}
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-500">
                {post.category} · {formatDate(post.publishedDate)}
              </div>
              <Link to="/news/$slug" params={{ slug: post.slug }} className="mt-1 block text-xl font-semibold hover:underline">
                {post.title}
              </Link>
              {post.summary && <p className="mt-1 text-slate-600">{post.summary}</p>}
            </div>
          </li>
        ))}
        {posts.length === 0 && <li className="text-slate-500">No posts yet. Run `make seed` or add some in Strapi.</li>}
      </ul>
    </main>
  )
}
