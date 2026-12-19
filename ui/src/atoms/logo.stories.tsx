import { Logo } from './logo'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Atoms/Logo',
  component: Logo,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          '**Placeholder** until the official CodeX logo files are supplied. The API will not change.',
      },
    },
  },
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

export const Wordmark: Story = {}
export const Lockup: Story = { args: { variant: 'lockup' } }
export const OnDark: Story = {
  args: { variant: 'lockup' },
  decorators: [
    (Story) => (
      <div className="dark rounded-lg bg-inverse p-8">
        <Story />
      </div>
    ),
  ],
}
