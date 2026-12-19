import { Link } from '../atoms/link'
import { cn } from '../lib/utils'
import type { ImageAsset } from '../lib/types'

export type OrganizationLogo = {
  id?: string | number
  name: string
  logo?: ImageAsset | null
  href?: string | null
}

export type OrganizationLogoWallProps = {
  organizations: Array<OrganizationLogo>
  /** Visually group by tier, e.g. "Founding members". */
  label?: string
  className?: string
}

/**
 * Member, sponsor or partner logos. Maps to Strapi "Organization": name, logo, website.
 * Logos render in grayscale and gain color on hover so no single brand dominates.
 * Organizations without a logo fall back to their name.
 */
function OrganizationLogoWall({
  organizations,
  label,
  className,
}: OrganizationLogoWallProps) {
  return (
    <div
      data-slot="organization-logo-wall"
      className={cn('space-y-6', className)}
    >
      {label && (
        <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          {label}
        </p>
      )}
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3 lg:grid-cols-4">
        {organizations.map((org) => {
          const content = org.logo ? (
            <img
              src={org.logo.src}
              alt={org.name}
              className="max-h-12 w-auto max-w-[70%] object-contain opacity-80 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
            />
          ) : (
            <span className="text-center font-serif text-lg font-semibold text-muted-foreground transition-colors group-hover:text-foreground">
              {org.name}
            </span>
          )
          return (
            <li
              key={org.id ?? org.name}
              className="group relative flex h-32 items-center justify-center bg-card p-6"
            >
              {org.href ? (
                <Link
                  href={org.href}
                  variant="plain"
                  showExternalIcon={false}
                  className="flex h-full w-full items-center justify-center"
                >
                  {content}
                </Link>
              ) : (
                content
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { OrganizationLogoWall }
