/**
 * Plain prop shapes shared by components. They are CMS-agnostic on purpose:
 * the website maps Strapi responses onto these in web/src/lib/adapters.ts.
 */

export interface ImageAsset {
  src: string
  alt: string
  width?: number | null
  height?: number | null
}

export interface LinkItem {
  label: string
  href: string
}

export type UseCaseStage = 'discovery' | 'planning' | 'execution'

export type ResourceType =
  'implementation-guide' | 'white-paper' | 'article' | 'tool' | 'other'

export type PostCategory =
  'news' | 'announcement' | 'publication' | 'event-recap'
