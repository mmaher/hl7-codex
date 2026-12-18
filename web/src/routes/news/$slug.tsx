import { Link, createFileRoute } from '@tanstack/react-router'
import { getPost } from '#/lib/content'
import { Blocks } from '#/components/Blocks'
import { formatDate } from '#/components/format'

export const Route = createFileRoute('/news/$slug')({
  loader: ({ params }) => getPost({ data: params.slug }),
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'News'} | CodeX` }] }),
  component: PostPage,
})

function PostPage() {
  const post = Route.useLoaderData()
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link to="/news" className="text-sm text-blue-700 underline">
        ← All news
      </Link>
      <div className="mt-6 text-xs uppercase tracking-wide text-slate-500">
        {post.category} · {formatDate(post.publishedDate)}
      </div>
      <h1 className="mt-2 text-4xl font-bold">{post.title}</h1>
      {post.summary && <p className="mt-4 text-lg text-slate-600">{post.summary}</p>}
      {post.cover && (
        <img src={post.cover.url} alt={post.cover.alternativeText ?? ''} className="mt-8 w-full rounded-lg" />
      )}
      <div className="mt-8">
        <Blocks content={post.body} />
      </div>
      {post.externalUrl && (
        <a href={post.externalUrl} className="mt-8 inline-block text-blue-700 underline" target="_blank" rel="noreferrer">
          Read on {post.sourceLabel ?? 'the source site'} →
        </a>
      )}
    </main>
  )
}
