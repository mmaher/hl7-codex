/**
 * Map Strapi content (lib/types.ts) onto @codex/ui component props.
 * Components stay CMS-agnostic; this is the only place that knows both shapes.
 */
import type {
  ImageAsset,
  MemberProfileProps,
  NewsCardProps,
  OrganizationLogo,
  UseCaseCardProps,
  UseCaseHeroProps,
} from '@codex/ui'
import type { Media, Organization, Person, Post, UseCase } from './types'

export function toImage(
  media: Media | null | undefined,
  fallbackAlt = '',
): ImageAsset | null {
  if (!media?.url) return null
  return {
    src: media.url,
    alt: media.alternativeText ?? fallbackAlt,
    width: media.width,
    height: media.height,
  }
}

export function toUseCaseCard(uc: UseCase): UseCaseCardProps & { id: string } {
  return {
    id: uc.documentId,
    title: uc.title,
    href: `/use-cases/${uc.slug}`,
    stage: uc.stage,
    summary: uc.summary,
    image: toImage(uc.cover),
  }
}

export function toUseCaseHero(uc: UseCase): UseCaseHeroProps {
  return {
    title: uc.title,
    stage: uc.stage,
    summary: uc.summary,
    image: toImage(uc.cover, uc.title),
    projectUrl: uc.confluenceUrl,
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Use cases', href: '/use-cases' },
    ],
  }
}

export function toMemberProfile(
  person: Person,
): MemberProfileProps & { id: string } {
  return {
    id: person.documentId,
    name: person.name,
    role: person.role,
    organization: person.organization?.name ?? null,
    photo: toImage(person.photo, person.name),
    bio: person.bio,
    profileUrl: person.profileUrl,
  }
}

export function toOrganizationLogo(org: Organization): OrganizationLogo {
  return {
    id: org.documentId,
    name: org.name,
    logo: toImage(org.logo, org.name),
    href: org.website,
  }
}

export function toNewsCard(post: Post): NewsCardProps & { id: string } {
  return {
    id: post.documentId,
    title: post.title,
    href: post.externalUrl ?? `/news/${post.slug}`,
    date: post.publishedDate,
    category: post.category,
    summary: post.summary,
    image: toImage(post.cover),
    source: post.sourceLabel,
  }
}
