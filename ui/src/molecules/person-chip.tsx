import type * as React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '../atoms/avatar'
import { cn, initials } from '../lib/utils'
import type { ImageAsset } from '../lib/types'

export type PersonChipProps = React.ComponentProps<'div'> & {
  name: string
  role?: string | null
  photo?: ImageAsset | null
  size?: 'sm' | 'default' | 'lg'
}

/** Compact person reference: avatar, name and role. For bylines, contacts and lists. */
function PersonChip({
  name,
  role,
  photo,
  size = 'default',
  className,
  ...props
}: PersonChipProps) {
  return (
    <div
      data-slot="person-chip"
      className={cn('flex items-center gap-3', className)}
      {...props}
    >
      <Avatar size={size}>
        {photo && <AvatarImage src={photo.src} alt="" />}
        <AvatarFallback className="bg-secondary text-xs font-semibold text-secondary-foreground">
          {initials(name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-sm font-semibold">{name}</p>
        {role && (
          <p className="truncate text-xs text-muted-foreground">{role}</p>
        )}
      </div>
    </div>
  )
}

export { PersonChip }
