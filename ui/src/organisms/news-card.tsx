import { ArrowUpRight } from 'lucide-react'
import { Badge } from '../atoms/badge'
import { Heading } from '../atoms/heading'
import { Link } from '../atoms/link'
import { cn, isExternalHref } from '../lib/utils'
import type { ImageAsset, PostCategory } from '../lib/types'

export const postCategoryLabels: Record<PostCategory, string> = {
  news: 'News',
  announcement: 'Announcement',
  publication: 'Publication',
  'event-recap': 'Event recap',
}

export type NewsCardProps = {
  title: string
  href: string
  /** ISO date (YYYY-MM-DD or full timestamp). */
  date: string
  category?: PostCategory
  summary?: string | null
  image?: ImageAsset | null
  /** Shown for external posts, e.g. "HL7 Blog". */
  source?: string | null
  /** `stacked` for grids, `row` for lists. */
  layout?: 'stacked' | 'row'
  className?: string
}

export function formatDate(date: string) {
  const d = new Date(date.length === 10 ? `${date}T00:00:00Z` : date)
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(d)
}

/** Post teaser. Maps to Strapi "Post": title, slug or externalUrl, publishedDate, category, summary, cover, sourceLabel. */
function NewsCard({
  title,
  href,
  date,
  category = 'news',
  summary,
  image,
  source,
  layout = 'stacked',
  className,
}: NewsCardProps) {
  const external = isExternalHref(href)
  const row = layout === 'row'
  return (
    <article
      data-slot="news-card"
      data-layout={layout}
      className={cn(
        'group relative flex gap-5',
        row ? 'flex-col sm:flex-row sm:items-start' : 'flex-col',
        className,
      )}
    >
      {image && (
        <img
          src={image.src}
          alt=""
          className={cn(
            'rounded-lg object-cover',
            row ? 'aspect-[4/3] w-full sm:w-56' : 'aspect-[16/9] w-full',
          )}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <Badge variant="secondary">{postCategoryLabels[category]}</Badge>
          <time dateTime={date}>{formatDate(date)}</time>
          {source && <span>· {source}</span>}
        </div>
        <Heading level={3} size="lg" className="group-hover:text-link">
          <Link
            href={href}
            variant="plain"
            showExternalIcon={false}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {title}
            {external && (
              <ArrowUpRight
                aria-hidden
                className="ml-1 inline size-4 align-[-0.1em]"
              />
            )}
          </Link>
        </Heading>
        {summary && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {summary}
          </p>
        )}
      </div>
    </article>
  )
}

export type NewsListProps = {
  posts: Array<Omit<NewsCardProps, 'layout'> & { id?: string | number }>
  layout?: 'grid' | 'list'
  className?: string
}

function NewsList({ posts, layout = 'grid', className }: NewsListProps) {
  return (
    <ul
      data-slot="news-list"
      className={cn(
        layout === 'grid'
          ? 'grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3'
          : 'divide-y',
        className,
      )}
    >
      {posts.map(({ id, ...post }) => (
        <li
          key={id ?? post.href}
          className={layout === 'list' ? 'py-8 first:pt-0' : undefined}
        >
          <NewsCard {...post} layout={layout === 'grid' ? 'stacked' : 'row'} />
        </li>
      ))}
    </ul>
  )
}

export { NewsCard, NewsList }
