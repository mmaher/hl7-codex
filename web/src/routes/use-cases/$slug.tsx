import { createFileRoute } from '@tanstack/react-router'
import { ArticleLayout, ResourceLink, UseCaseHero } from '@codex/ui'
import { getUseCase } from '#/lib/content'
import { toUseCaseHero } from '#/lib/adapters'
import { Blocks } from '#/components/Blocks'

export const Route = createFileRoute('/use-cases/$slug')({
  loader: ({ params }) => getUseCase({ data: params.slug }),
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? 'Use Case'} | CodeX` }],
  }),
  component: UseCasePage,
})

function UseCasePage() {
  const uc = Route.useLoaderData()
  const resources = (uc.resources ?? []).filter((r) => r.url)
  return (
    <ArticleLayout
      header={<UseCaseHero {...toUseCaseHero(uc)} />}
      aside={
        resources.length > 0 ? (
          <div className="space-y-3">
            <h2 className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
              Resources
            </h2>
            {resources.map((r) => (
              <ResourceLink
                key={r.documentId}
                title={r.title}
                href={r.url ?? '#'}
                type={r.type}
                summary={r.summary}
              />
            ))}
          </div>
        ) : undefined
      }
    >
      <Blocks content={uc.body} />
    </ArticleLayout>
  )
}
