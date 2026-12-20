'use client'

import * as React from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '../atoms/button'
import { Container } from '../atoms/container'
import { Link } from '../atoms/link'
import { Logo } from '../atoms/logo'
import { NavItem } from '../molecules/nav-item'
import { cn } from '../lib/utils'
import type { LinkItem } from '../lib/types'

export type SiteHeaderProps = {
  nav: Array<LinkItem>
  /** Current pathname, used to mark the active item. */
  currentPath?: string
  /** Optional call to action at the end of the bar (e.g. "Get involved"). */
  cta?: LinkItem
  className?: string
}

function isActive(href: string, currentPath?: string) {
  if (!currentPath) return false
  if (href === '/') return currentPath === '/'
  return currentPath === href || currentPath.startsWith(`${href}/`)
}

/** Global site header with primary navigation and a mobile menu. */
function SiteHeader({ nav, currentPath, cta, className }: SiteHeaderProps) {
  const [open, setOpen] = React.useState(false)
  const menuId = React.useId()

  React.useEffect(() => setOpen(false), [currentPath])

  return (
    <header
      data-slot="site-header"
      className={cn(
        'sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md',
        className,
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" variant="plain" aria-label="CodeX home">
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden h-full items-center gap-7 md:flex"
        >
          {nav.map((item) => (
            <NavItem
              key={item.href}
              {...item}
              active={isActive(item.href, currentPath)}
              className="flex h-full items-center"
            />
          ))}
          {cta && (
            <Button asChild size="sm" variant="brand">
              <Link href={cta.href} variant="plain" showExternalIcon={false}>
                {cta.label}
              </Link>
            </Button>
          )}
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </Container>

      <nav
        id={menuId}
        aria-label="Primary mobile"
        hidden={!open}
        className="border-t bg-background md:hidden"
      >
        <Container className="flex flex-col py-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              variant="nav"
              aria-current={
                isActive(item.href, currentPath) ? 'page' : undefined
              }
              className="py-2.5 text-base"
            >
              {item.label}
            </Link>
          ))}
          {cta && (
            <Button asChild variant="brand" className="mt-3">
              <Link href={cta.href} variant="plain" showExternalIcon={false}>
                {cta.label}
              </Link>
            </Button>
          )}
        </Container>
      </nav>
    </header>
  )
}

export { SiteHeader }
