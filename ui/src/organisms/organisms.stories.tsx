import { Button } from '../atoms/button'
import { Link } from '../atoms/link'
import {
  footerColumns,
  members,
  organizations,
  posts,
  siteNav,
  useCases,
} from '../fixtures'
import { CtaBand } from './cta-band'
import { Hero } from './hero'
import { MemberGrid } from './member-profile'
import { NewsList } from './news-card'
import { OrganizationLogoWall } from './organization-logo-wall'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'
import { UseCaseGrid } from './use-case-card'
import type { Meta, StoryObj } from '@storybook/react-vite'

/*
 * Organisms are page sections. Each maps to a CMS content type; props are plain data
 * that web/src/lib/adapters.ts produces from Strapi responses.
 */

export const MemberGridStory: StoryObj = {
  name: 'MemberGrid',
  render: () => <MemberGrid members={members} />,
}

export const UseCaseGridStory: StoryObj = {
  name: 'UseCaseGrid',
  render: () => <UseCaseGrid items={useCases} />,
}

export const NewsGrid: StoryObj = {
  name: 'NewsList / Grid',
  render: () => <NewsList posts={posts} />,
}

export const NewsRows: StoryObj = {
  name: 'NewsList / List',
  render: () => <NewsList posts={posts} layout="list" />,
}

export const LogoWall: StoryObj = {
  name: 'OrganizationLogoWall',
  render: () => (
    <OrganizationLogoWall label="Members" organizations={organizations} />
  ),
}

export const HeroStory: StoryObj<typeof Hero> = {
  name: 'Hero',
  render: (args) => <Hero {...args} />,
  args: {
    eyebrow: 'HL7 FHIR Accelerator',
    title: 'Better cancer data for better care and research',
    lead: 'CodeX is a member-driven community putting FHIR to work for patients, clinicians and researchers.',
    actions: (
      <>
        <Button asChild variant="brand" size="lg">
          <Link href="/community" variant="plain">
            Join CodeX
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/use-cases" variant="plain">
            Explore use cases
          </Link>
        </Button>
      </>
    ),
  },
  parameters: { layout: 'fullscreen' },
}

export const CtaBandStory: StoryObj<typeof CtaBand> = {
  name: 'CtaBand',
  render: (args) => <CtaBand {...args} />,
  args: {
    title: 'Help shape the future of oncology data',
    body: 'Join health systems, researchers and technology partners already working on CodeX use cases.',
    primaryAction: { label: 'Become a member', href: '/community#join' },
    secondaryAction: { label: 'Talk to us', href: 'mailto:codex@example.org' },
  },
  argTypes: { tone: { control: 'inline-radio', options: ['brand', 'subtle'] } },
  parameters: { layout: 'fullscreen' },
}

export const Header: StoryObj<typeof SiteHeader> = {
  name: 'SiteHeader',
  render: (args) => <SiteHeader {...args} />,
  args: {
    nav: siteNav,
    currentPath: '/use-cases',
    cta: { label: 'Join CodeX', href: '/community#join' },
  },
  parameters: { layout: 'fullscreen' },
}

export const Footer: StoryObj<typeof SiteFooter> = {
  name: 'SiteFooter',
  render: (args) => <SiteFooter {...args} />,
  args: { columns: footerColumns },
  parameters: { layout: 'fullscreen' },
}

const meta = {
  title: 'Organisms/More organisms',
} satisfies Meta

export default meta
