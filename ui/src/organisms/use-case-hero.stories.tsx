import { UseCaseHero } from './use-case-hero'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Organisms/UseCaseHero',
  component: UseCaseHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Header for a use case detail page. Fed from the Strapi **Use Case** type: `title`, `stage`, `summary`, `cover` → `image`, `confluenceUrl` → `projectUrl`.',
      },
    },
  },
  args: {
    title: 'Radiation Therapy Treatment Data',
    stage: 'execution',
    summary:
      'Capture a structured summary of radiation treatment at the end of a course so it can travel with the patient across systems.',
    projectUrl: 'https://confluence.hl7.org/',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Use cases', href: '/use-cases' },
    ],
  },
  argTypes: {
    stage: {
      control: 'inline-radio',
      options: ['discovery', 'planning', 'execution'],
    },
  },
} satisfies Meta<typeof UseCaseHero>

export default meta
type Story = StoryObj<typeof meta>

export const Execution: Story = {}
export const Discovery: Story = {
  args: {
    title: 'Integrated Trial Matching',
    stage: 'discovery',
    summary:
      'Help patients and clinicians find eligible clinical trials using standardized oncology data.',
    projectUrl: null,
  },
}
export const WithImage: Story = {
  args: {
    image: {
      src:
        'data:image/svg+xml;utf8,' +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#2d4b7a"/><circle cx="300" cy="80" r="120" fill="#3d6094"/><circle cx="90" cy="260" r="90" fill="#c8401a" opacity=".8"/></svg>',
        ),
      alt: 'Abstract illustration',
    },
  },
}
export const Minimal: Story = {
  args: { summary: null, projectUrl: null, breadcrumbs: undefined },
}
