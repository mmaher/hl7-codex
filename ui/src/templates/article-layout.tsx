import type * as React from 'react'
import { Container } from '../atoms/container'
import { cn } from '../lib/utils'

export type ArticleLayoutProps = {
  /** Usually a hero organism (UseCaseHero) or a simple title block. */
  header?: React.ReactNode
  /** Main reading column, typically <Prose>. */
  children: React.ReactNode
  /** Sidebar: resources, contacts, metadata. Stacks below the body on small screens. */
  aside?: React.ReactNode
  className?: string
}

/** Long-form page: news post, use case detail, Our Story. */
function ArticleLayout({
  header,
  children,
  aside,
  className,
}: ArticleLayoutProps) {
  return (
    <div data-slot="article-layout" className={className}>
      {header}
      <Container
        className={cn(
          'py-section',
          aside &&
            'grid gap-12 lg:grid-cols-[minmax(0,var(--container-prose))_minmax(0,20rem)] lg:justify-between',
        )}
      >
        <div className="min-w-0">{children}</div>
        {aside && (
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {aside}
          </aside>
        )}
      </Container>
    </div>
  )
}

export { ArticleLayout }
