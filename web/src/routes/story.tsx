import { createFileRoute } from '@tanstack/react-router'
import { getStoryPage } from '#/lib/content'
import { Blocks } from '#/components/Blocks'

export const Route = createFileRoute('/story')({
  loader: () => getStoryPage(),
  head: () => ({ meta: [{ title: 'Our Story | CodeX' }] }),
  component: Story,
})

function Story() {
  const story = Route.useLoaderData()
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">{story?.title ?? 'Our Story'}</h1>
      <div className="mt-8">
        <Blocks content={story?.body} />
      </div>
    </main>
  )
}
