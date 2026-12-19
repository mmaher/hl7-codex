import type * as React from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from '../atoms/link'
import { cn } from '../lib/utils'
import type { LinkItem } from '../lib/types'

export type BreadcrumbProps = React.ComponentProps<'nav'> & {
  /** Ancestors of the current page, outermost first. */
  items: Array<LinkItem>
  /** Label for the current page. */
  current: string
}

function Breadcrumb({ items, current, className, ...props }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      data-slot="breadcrumb"
      className={cn('text-sm', className)}
      {...props}
    >
      <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-1.5">
            <Link
              href={item.href}
              variant="subtle"
              className="text-muted-foreground"
            >
              {item.label}
            </Link>
            <ChevronRight aria-hidden className="size-3.5" />
          </li>
        ))}
        <li aria-current="page" className="font-medium text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  )
}

export { Breadcrumb }
