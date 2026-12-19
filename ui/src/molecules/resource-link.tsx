import {
  ArrowRight,
  BookOpen,
  FileText,
  Newspaper,
  Wrench,
  Link2,
} from 'lucide-react'
import { Link } from '../atoms/link'
import { cn } from '../lib/utils'
import type { LucideIcon } from 'lucide-react'
import type { ResourceType } from '../lib/types'

export const resourceTypeMeta: Record<
  ResourceType,
  { label: string; icon: LucideIcon }
> = {
  'implementation-guide': { label: 'Implementation guide', icon: BookOpen },
  'white-paper': { label: 'White paper', icon: FileText },
  article: { label: 'Article', icon: Newspaper },
  tool: { label: 'Tool', icon: Wrench },
  other: { label: 'Resource', icon: Link2 },
}

export type ResourceLinkProps = {
  title: string
  href: string
  type?: ResourceType
  summary?: string | null
  className?: string
}

/** A row linking to an implementation guide, paper or tool. The whole row is clickable. */
function ResourceLink({
  title,
  href,
  type = 'other',
  summary,
  className,
}: ResourceLinkProps) {
  const meta = resourceTypeMeta[type]
  const Icon = meta.icon
  return (
    <div
      data-slot="resource-link"
      className={cn(
        'group relative flex gap-4 rounded-lg border bg-card p-4 transition-colors hover:border-ring/40 hover:bg-accent/40',
        className,
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-muted-foreground">
          {meta.label}
        </p>
        <Link
          href={href}
          variant="plain"
          showExternalIcon={false}
          className="font-semibold after:absolute after:inset-0 after:content-['']"
        >
          {title}
        </Link>
        {summary && (
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {summary}
          </p>
        )}
      </div>
      <ArrowRight
        aria-hidden
        className="size-4 shrink-0 self-center text-muted-foreground transition-transform group-hover:translate-x-0.5"
      />
    </div>
  )
}

export { ResourceLink }
