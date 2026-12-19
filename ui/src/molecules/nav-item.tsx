import { Link } from '../atoms/link'
import { cn } from '../lib/utils'

export type NavItemProps = {
  label: string
  href: string
  active?: boolean
  className?: string
}

/** One entry in the primary navigation. Marks the current page with aria-current. */
function NavItem({ label, href, active, className }: NavItemProps) {
  return (
    <Link
      href={href}
      variant="nav"
      aria-current={active ? 'page' : undefined}
      className={cn(
        'relative py-2 text-sm font-medium',
        active &&
          'after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-brand',
        className,
      )}
    >
      {label}
    </Link>
  )
}

export { NavItem }
