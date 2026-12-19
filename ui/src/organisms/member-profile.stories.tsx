import { members } from '../fixtures'
import { MemberGrid, MemberProfile } from './member-profile'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Organisms/MemberProfile',
  component: MemberProfile,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A person in the CodeX community. Fed from the Strapi **Person** type: `name`, `role`, `organization.name`, `photo`, `bio`, `profileUrl`. Without a photo it shows initials.',
      },
    },
  },
  args: { ...members[0] },
  argTypes: {
    variant: { control: 'inline-radio', options: ['card', 'feature'] },
  },
} satisfies Meta<typeof MemberProfile>

export default meta
type Story = StoryObj<typeof meta>

export const Card: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
}
export const Feature: Story = { args: { ...members[1], variant: 'feature' } }
export const Grid: Story = { render: () => <MemberGrid members={members} /> }
