import type * as React from 'react'
import { cn } from '../lib/utils'

/**
 * Typography for long-form CMS content. Wrap any rendered rich text
 * (Strapi blocks, Markdown, HTML) and it picks up the CodeX reading styles.
 */
function Prose({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="prose"
      className={cn('codex-prose', className)}
      {...props}
    />
  )
}

export { Prose }
