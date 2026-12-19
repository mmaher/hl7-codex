import { Link } from './link'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Atoms/Link',
  component: Link,
  tags: ['autodocs'],
  args: { href: '/use-cases', children: 'See all use cases' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['inline', 'subtle', 'nav', 'plain'],
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Internal links render the app router link supplied through `LinkProvider`. External links open in a new tab, get an arrow and a screen-reader hint.',
      },
    },
  },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {}
export const External: Story = {
  args: {
    href: 'https://hl7.org/fhir/',
    children: 'Read the FHIR specification',
  },
}
export const InParagraph: Story = {
  render: () => (
    <p className="max-w-prose text-base leading-relaxed">
      CodeX builds on <Link href="https://hl7.org/fhir/">HL7 FHIR</Link> and
      works through <Link href="/use-cases">member-driven use cases</Link> to
      put standards into practice.
    </p>
  ),
}
