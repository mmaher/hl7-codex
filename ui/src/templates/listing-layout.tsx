import type * as React from 'react'
import { Container } from '../atoms/container'
import { Heading } from '../atoms/heading'
import { Eyebrow, Text } from '../atoms/text'
import { cn } from '../lib/utils'

export type ListingLayoutProps = {
  title: string
  eyebrow?: string
  intro?: React.ReactNode
  /** Filters or tabs shown above the results. */
  toolbar?: React.ReactNode
  children: React.ReactNode
  className?: string
}

/** Index page for a collection: news, use cases, community. */
function ListingLayout({
  title,
  eyebrow,
  intro,
  toolbar,
  children,
  className,
}: ListingLayoutProps) {
  return (
    <div data-slot="listing-layout" className={className}>
      <div className="border-b bg-subtle">
        <Container className="space-y-4 py-14 md:py-20">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={1} size="display-xl">
            {title}
          </Heading>
          {intro && (
            <Text size="lead" tone="muted" className="max-w-2xl">
              {intro}
            </Text>
          )}
        </Container>
      </div>
      <Container className={cn('py-12 md:py-16')}>
        {toolbar && <div className="mb-10">{toolbar}</div>}
        {children}
      </Container>
    </div>
  )
}

export { ListingLayout }
