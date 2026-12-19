/**
 * Sample content for stories and tests. Names of people and organizations are fictional.
 * Shapes match the component props, i.e. what web/src/lib/adapters.ts produces from Strapi.
 */
import type { LinkItem } from '../lib/types'
import type { UseCaseCardProps } from '../organisms/use-case-card'
import type { MemberProfileProps } from '../organisms/member-profile'
import type { OrganizationLogo } from '../organisms/organization-logo-wall'
import type { NewsCardProps } from '../organisms/news-card'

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
      { label: 'Become a member', href: '/community#join' },
      { label: 'Project spaces', href: 'https://confluence.hl7.org/' },
      { label: 'Contact us', href: 'mailto:codex@example.org' },
    ],
  },
  {
    title: 'HL7',
    links: [
      { label: 'HL7 International', href: 'https://www.hl7.org/' },
      { label: 'FHIR', href: 'https://hl7.org/fhir/' },
      {
        label: 'FHIR Accelerators',
        href: 'https://www.hl7.org/about/fhir-accelerator/',
      },
    ],
  },
]

export const useCases: Array<UseCaseCardProps & { id: string }> = [
  {
    id: 'rt',
    title: 'Radiation Therapy Treatment Data',
    href: '/use-cases/radiation-therapy-treatment-data',
    stage: 'execution',
    summary:
      'Capture a structured summary of radiation treatment at the end of a course so it can travel with the patient across systems.',
  },
  {
    id: 'registry',
    title: 'Cancer Registry Reporting',
    href: '/use-cases/cancer-registry-reporting',
    stage: 'planning',
    summary:
      'Reduce manual abstraction by reporting cancer cases to registries directly from structured EHR data.',
  },
  {
    id: 'trials',
    title: 'Integrated Trial Matching',
    href: '/use-cases/integrated-trial-matching',
    stage: 'discovery',
    summary:
      'Help patients and clinicians find eligible clinical trials using standardized oncology data.',
  },
]

export const members: Array<MemberProfileProps & { id: string }> = [
  {
    id: 'p1',
    name: 'Jordan Ellis',
    role: 'Executive Director',
    organization: 'Example Health Alliance',
    bio: 'Jordan leads strategy and partnerships, bringing two decades of experience in health data standards and clinical informatics.',
    profileUrl: 'https://example.org/people/jordan-ellis',
  },
  {
    id: 'p2',
    name: 'Priya Natarajan',
    role: 'Chair, Steering Committee',
    organization: 'Northwind Cancer Center',
    bio: 'Priya is a medical oncologist focused on real-world evidence and the use of structured data in clinical research.',
  },
  {
    id: 'p3',
    name: 'Sam Okafor',
    role: 'Technical Director',
    organization: 'Contoso Interop',
    bio: 'Sam guides the technical work across use cases, from implementation guides to connectathon testing.',
  },
]

export const organizations: Array<OrganizationLogo> = [
  { name: 'Example Health Alliance', href: 'https://example.org' },
  { name: 'Northwind Cancer Center' },
  { name: 'Contoso Interop' },
  { name: 'Fabrikam Labs' },
  { name: 'Tailspin Research' },
  { name: 'Lakeshore Oncology' },
  { name: 'Woodgrove Health' },
  { name: 'Adatum EHR' },
]

export const posts: Array<NewsCardProps & { id: string }> = [
  {
    id: 'n1',
    title: 'CodeX welcomes new members to the accelerator',
    href: '/news/new-members',
    date: '2026-11-18',
    category: 'announcement',
    summary:
      'Several health systems and technology companies joined CodeX this quarter, expanding work on oncology data exchange.',
  },
  {
    id: 'n2',
    title: 'Highlights from the September FHIR Connectathon',
    href: '/news/connectathon-highlights',
    date: '2026-10-02',
    category: 'event-recap',
    summary:
      'Teams tested radiation therapy summaries and registry reporting end to end. Here is what we learned.',
  },
  {
    id: 'n3',
    title: 'Structured oncology data in practice',
    href: 'https://blog.example.org/structured-oncology-data',
    date: '2026-08-21',
    category: 'publication',
    source: 'Example Journal',
    summary:
      'A peer-reviewed look at how standardized cancer data elements affect research and care coordination.',
  },
]
