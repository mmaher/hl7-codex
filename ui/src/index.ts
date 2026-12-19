/**
 * @codex/ui: CodeX design system.
 * Import styles once at the app root: `@import '@codex/ui/styles.css';`
 */

// Utilities
export { cn } from './lib/utils'
export { LinkProvider, useLinkComponent } from './lib/link'
export type { LinkComponentProps } from './lib/link'
export type * from './lib/types'

// Atoms
export * from './atoms/avatar'
export * from './atoms/badge'
export * from './atoms/button'
export * from './atoms/container'
export * from './atoms/heading'
export * from './atoms/input'
export * from './atoms/link'
export * from './atoms/logo'
export * from './atoms/separator'
export * from './atoms/text'

// Molecules
export * from './molecules/breadcrumb'
export * from './molecules/callout'
export * from './molecules/card'
export * from './molecules/nav-item'
export * from './molecules/person-chip'
export * from './molecules/prose'
export * from './molecules/resource-link'
export * from './molecules/section-heading'
export * from './molecules/stage-badge'

// Organisms
export * from './organisms/cta-band'
export * from './organisms/hero'
export * from './organisms/member-profile'
export * from './organisms/news-card'
export * from './organisms/organization-logo-wall'
export * from './organisms/site-footer'
export * from './organisms/site-header'
export * from './organisms/use-case-card'
export * from './organisms/use-case-hero'

// Templates
export * from './templates/article-layout'
export * from './templates/listing-layout'
export * from './templates/page-shell'
