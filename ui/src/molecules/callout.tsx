import type * as React from 'react'
import { cva } from 'class-variance-authority'
import { AlertTriangle, Info, Lightbulb } from 'lucide-react'
import { cn } from '../lib/utils'
import type { VariantProps } from 'class-variance-authority'

const calloutVariants = cva('flex gap-3 rounded-lg border-l-4 p-4 text-sm', {
  variants: {
    tone: {
      info: 'border-l-navy-500 bg-secondary text-secondary-foreground',
      tip: 'border-l-teal-500 bg-stage-discovery-subtle text-foreground',
      warning:
        'border-l-ember-500 bg-ember-50 text-ember-950 dark:bg-ember-950/40 dark:text-ember-100',
    },
  },
  defaultVariants: { tone: 'info' },
})

const icons = { info: Info, tip: Lightbulb, warning: AlertTriangle }

export type CalloutProps = React.ComponentProps<'aside'> &
  VariantProps<typeof calloutVariants> & { title?: string }

/** Highlighted note inside long-form content. */
function Callout({ tone, title, className, children, ...props }: CalloutProps) {
  const Icon = icons[tone ?? 'info']
  return (
    <aside
      data-slot="callout"
      className={cn(calloutVariants({ tone }), className)}
      {...props}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div className="space-y-1">
        {title && <p className="font-semibold">{title}</p>}
        <div className="leading-relaxed">{children}</div>
      </div>
    </aside>
  )
}

export { Callout, calloutVariants }
