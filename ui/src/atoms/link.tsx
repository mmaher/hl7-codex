import type * as React from 'react'
import { cva } from 'class-variance-authority'
import { ArrowUpRight } from 'lucide-react'
import { cn, isExternalHref } from '../lib/utils'
import { useLinkComponent } from '../lib/link'
import type { VariantProps } from 'class-variance-authority'

const linkVariants = cva(
  'rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 transition-colors',
  {
    variants: {
      variant: {
        inline:
          'text-link underline decoration-1 underline-offset-[0.2em] hover:decoration-2',
        subtle:
          'text-foreground hover:text-link hover:underline underline-offset-[0.2em]',
        nav: 'text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground aria-[current=page]:font-semibold',
        plain: '',
      },
    },
    defaultVariants: { variant: 'inline' },
  },
)

export type LinkProps = Omit<React.ComponentProps<'a'>, 'href'> &
  VariantProps<typeof linkVariants> & {
    href: string
    /** Show the external-link arrow. Defaults to true for external URLs with the inline variant. */
    showExternalIcon?: boolean
  }

/**
 * Text link. Internal hrefs render the app's router link (see LinkProvider);
 * external hrefs open in a new tab with rel="noreferrer".
 */
function Link({
  href,
  variant,
  className,
  children,
  showExternalIcon,
  ...props
}: LinkProps) {
  const RouterLink = useLinkComponent()
  const classes = cn(linkVariants({ variant }), className)
  if (isExternalHref(href)) {
    const icon = showExternalIcon ?? (variant ?? 'inline') === 'inline'
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        {...props}
      >
        {children}
        {icon && (
          <ArrowUpRight
            aria-hidden
            className="ml-0.5 inline size-[0.9em] align-[-0.1em]"
          />
        )}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }
  return (
    <RouterLink href={href} className={classes} {...props}>
      {children}
    </RouterLink>
  )
}

export { Link, linkVariants }
