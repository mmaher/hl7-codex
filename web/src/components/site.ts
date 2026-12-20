import type { LinkItem } from '@codex/ui'

export const siteNav: Array<LinkItem> = [
  { label: 'Use cases', href: '/use-cases' },
  { label: 'News', href: '/news' },
  { label: 'Community', href: '/community' },
  { label: 'Our story', href: '/story' },
]

export const footerColumns: Array<{ title: string; links: Array<LinkItem> }> = [
  { title: 'Explore', links: siteNav },
  {
    title: 'Get involved',
    links: [
      { label: 'Community', href: '/community' },
      { label: 'Project spaces', href: 'https://confluence.hl7.org/' },
    ],
  },
  {
    title: 'HL7',
    links: [
      { label: 'HL7 International', href: 'https://www.hl7.org/' },
      { label: 'FHIR', href: 'https://hl7.org/fhir/' },
    ],
  },
]
