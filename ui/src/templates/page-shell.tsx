import type * as React from 'react'
import { cn } from '../lib/utils'

export type PageShellProps = {
  header: React.ReactNode
  footer: React.ReactNode
  children: React.ReactNode
  className?: string
}

/** Site frame: skip link, header, main landmark and footer. */
function PageShell({ header, footer, children, className }: PageShellProps) {
  return (
    <div
      data-slot="page-shell"
      className={cn('flex min-h-screen flex-col', className)}
    >
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      {header}
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      {footer}
    </div>
  )
}

export { PageShell }
