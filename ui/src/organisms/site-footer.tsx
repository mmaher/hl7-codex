import type * as React from 'react'
import { Container } from '../atoms/container'
import { Link } from '../atoms/link'
import { Logo } from '../atoms/logo'
import { cn } from '../lib/utils'
import type { LinkItem } from '../lib/types'

export type SiteFooterProps = {
  columns?: Array<{ title: string; links: Array<LinkItem> }>
  tagline?: string
  /** Small print, e.g. copyright. Defaults to an HL7 notice. */
  legal?: React.ReactNode
  className?: string
}

/** Global footer on the inverse (dark) band. */
function SiteFooter({
  columns = [],
  tagline = 'CodeX is an HL7 FHIR Accelerator building a community to accelerate interoperable data modeling and applications for cancer care and research.',
  legal,
  className,
}: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      className={cn('dark bg-inverse py-16 text-foreground', className)}
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div className="max-w-sm space-y-4">
            <Logo variant="lockup" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              {tagline}
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      variant="subtle"
                      showExternalIcon={false}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t pt-6 text-xs text-muted-foreground">
          {legal ?? (
            <>
              © {new Date().getFullYear()} Health Level Seven International. HL7
              and FHIR are registered trademarks of HL7.
            </>
          )}
        </div>
      </Container>
    </footer>
  )
}

export { SiteFooter }
