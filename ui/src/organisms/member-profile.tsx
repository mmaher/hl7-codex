import { ArrowUpRight } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '../atoms/avatar'
import { Heading } from '../atoms/heading'
import { Link } from '../atoms/link'
import { cn, initials } from '../lib/utils'
import type { ImageAsset } from '../lib/types'

export type MemberProfileProps = {
  name: string
  role?: string | null
  organization?: string | null
  photo?: ImageAsset | null
  bio?: string | null
  profileUrl?: string | null
  /**
   * `card`: compact tile for people grids (Community page).
   * `feature`: wide layout with full bio, for leadership spotlights.
   */
  variant?: 'card' | 'feature'
  className?: string
}

/**
 * A person in the CodeX community. Maps to the Strapi "Person" type:
 * name, role, organization.name, photo, bio and profileUrl.
 */
function MemberProfile({
  name,
  role,
  organization,
  photo,
  bio,
  profileUrl,
  variant = 'card',
  className,
}: MemberProfileProps) {
  const feature = variant === 'feature'
  return (
    <article
      data-slot="member-profile"
      data-variant={variant}
      className={cn(
        'flex rounded-xl border bg-card text-card-foreground',
        feature
          ? 'flex-col gap-6 p-6 sm:flex-row sm:gap-8 sm:p-8'
          : 'flex-col items-start gap-4 p-6',
        className,
      )}
    >
      <Avatar
        className={cn('rounded-lg', feature ? 'size-28 sm:size-36' : 'size-16')}
      >
        {photo && (
          <AvatarImage src={photo.src} alt="" className="object-cover" />
        )}
        <AvatarFallback
          className={cn(
            'rounded-lg bg-secondary font-serif font-semibold text-secondary-foreground',
            feature ? 'text-3xl' : 'text-lg',
          )}
        >
          {initials(name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-1">
        <Heading level={3} size={feature ? 'xl' : 'md'}>
          {name}
        </Heading>
        {role && <p className="text-sm font-medium text-foreground">{role}</p>}
        {organization && (
          <p className="text-sm text-muted-foreground">{organization}</p>
        )}
        {bio && (
          <p
            className={cn(
              'pt-3 text-sm leading-relaxed text-muted-foreground',
              !feature && 'line-clamp-4',
            )}
          >
            {bio}
          </p>
        )}
        {profileUrl && (
          <div className="pt-3">
            <Link
              href={profileUrl}
              variant="inline"
              showExternalIcon={false}
              className="inline-flex items-center gap-1 text-sm font-semibold"
            >
              Full profile
              <ArrowUpRight aria-hidden className="size-3.5" />
              <span className="sr-only"> for {name}</span>
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}

export type MemberGridProps = {
  members: Array<Omit<MemberProfileProps, 'variant'> & { id?: string | number }>
  className?: string
}

function MemberGrid({ members, className }: MemberGridProps) {
  return (
    <ul
      data-slot="member-grid"
      className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-3', className)}
    >
      {members.map(({ id, ...m }) => (
        <li key={id ?? m.name} className="flex">
          <MemberProfile {...m} className="w-full" />
        </li>
      ))}
    </ul>
  )
}

export { MemberProfile, MemberGrid }
