import { Link } from '@tanstack/react-router'
import type { LinkComponentProps } from '@codex/ui'

/**
 * Bridges @codex/ui links to TanStack Router, so internal links get client-side
 * navigation and preloading. Passed to <LinkProvider> in __root.tsx.
 */
export function RouterLink({ href, ...props }: LinkComponentProps) {
  // Library components only know plain hrefs; the router validates them at runtime.
  return <Link to={href as '/'} {...props} />
}
