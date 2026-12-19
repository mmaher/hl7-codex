import { ArrowRight } from 'lucide-react'
import { Heading } from '../atoms/heading'
import { Link } from '../atoms/link'
import { StageBadge } from '../molecules/stage-badge'
import { cn } from '../lib/utils'
import type { ImageAsset, UseCaseStage } from '../lib/types'

export type UseCaseCardProps = {
  title: string
  href: string
  stage: UseCaseStage
  summary?: string | null
  image?: ImageAsset | null
  className?: string
}

/** Use case teaser for listings. The whole card is one link target. */
function UseCaseCard({
  title,
  href,
  stage,
  summary,
  image,
  className,
}: UseCaseCardProps) {
  return (
    <article
      data-slot="use-case-card"
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card transition-shadow hover:shadow-raised',
        className,
      )}
    >
      {image ? (
        <img
          src={image.src}
          alt=""
          className="aspect-[16/9] w-full object-cover"
        />
      ) : (
        <div
          aria-hidden
          className="aspect-[16/9] w-full bg-secondary bg-[radial-gradient(var(--color-navy-200)_1px,transparent_1px)] [background-size:16px_16px]"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <StageBadge stage={stage} />
        <Heading level={3} size="lg">
          <Link
            href={href}
            variant="plain"
            className="after:absolute after:inset-0 after:content-['']"
          >
            {title}
          </Link>
        </Heading>
        {summary && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {summary}
          </p>
        )}
        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-link"
        >
          Explore use case
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  )
}

export type UseCaseGridProps = {
  items: Array<UseCaseCardProps & { id?: string | number }>
  className?: string
}

function UseCaseGrid({ items, className }: UseCaseGridProps) {
  return (
    <ul
      data-slot="use-case-grid"
      className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-3', className)}
    >
      {items.map(({ id, ...item }) => (
        <li key={id ?? item.href} className="flex">
          <UseCaseCard {...item} className="w-full" />
        </li>
      ))}
    </ul>
  )
}

export { UseCaseCard, UseCaseGrid }
