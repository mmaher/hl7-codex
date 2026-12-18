
/** Shapes returned by the Strapi REST API (Strapi 5 flat format). Keep in sync with the schema.json files under cms/src/api. */

/** JSON-safe value, so server functions can serialize it. */
export type Json = string | number | boolean | null | Json[] | { [key: string]: Json }

/** Strapi "blocks" rich text, kept as plain JSON; <Blocks> casts it for the renderer. */
export type RichText = Json[]

interface Doc {
  id: number
  documentId: string
  createdAt: string
  updatedAt: string
  publishedAt: string | null
}

export interface Media {
  id: number
  url: string
  alternativeText: string | null
  width: number | null
  height: number | null
}

export interface Post extends Doc {
  title: string
  slug: string
  publishedDate: string
  category: 'news' | 'announcement' | 'publication' | 'event-recap'
  summary: string | null
  body: RichText | null
  cover: Media | null
  externalUrl: string | null
  sourceLabel: string | null
  featured: boolean
}

export type UseCaseStage = 'discovery' | 'planning' | 'execution'

export interface Resource extends Doc {
  title: string
  slug: string | null
  type: 'implementation-guide' | 'white-paper' | 'article' | 'tool' | 'other'
  summary: string | null
  url: string | null
  repoUrl: string | null
  publishedDate: string | null
}

export interface UseCase extends Doc {
  title: string
  slug: string
  stage: UseCaseStage
  summary: string | null
  body: RichText | null
  cover: Media | null
  confluenceUrl: string | null
  sortOrder: number
  resources?: Resource[]
}

export interface Organization extends Doc {
  name: string
  slug: string | null
  logo: Media | null
  type: 'member' | 'operating-committee' | 'sponsor' | 'partner'
  website: string | null
  description: string | null
}

export interface Person extends Doc {
  name: string
  slug: string | null
  photo: Media | null
  role: string | null
  group: 'leadership' | 'steering-committee' | 'operating-committee' | 'staff'
  bio: string | null
  profileUrl: string | null
  sortOrder: number
  organization: Organization | null
}

export interface HomePage extends Doc {
  heroTitle: string
  heroSubtitle: string | null
  intro: RichText | null
}

export interface StoryPage extends Doc {
  title: string
  body: RichText | null
}
