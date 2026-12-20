import type * as React from 'react'
import { Heading } from '../atoms/heading'
import { Eyebrow, Text } from '../atoms/text'
import { cn } from '../lib/utils'

export type SectionHeadingProps = {
  title: React.ReactNode
  eyebrow?: string
  intro?: React.ReactNode
  /** Optional link or button shown at the end (e.g. "All news"). */
  action?: React.ReactNode
  align?: 'start' | 'center'
  level?: 1 | 2 | 3
  className?: string
}

/** Eyebrow, heading, intro and optional action that open a page section. */
function SectionHeading({
  title,
  eyebrow,
  intro,
  action,
  align = 'start',
  level = 2,
  className,
}: SectionHeadingProps) {
  return (
    <div
      data-slot="section-heading"
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        align === 'center' &&
          'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div
        className={cn('max-w-2xl space-y-3', align === 'center' && 'mx-auto')}
      >
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading level={level} size="display-md">
          {title}
        </Heading>
        {intro && (
          <Text size="lead" tone="muted">
            {intro}
          </Text>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

export { SectionHeading }
