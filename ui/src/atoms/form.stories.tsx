import { Avatar, AvatarFallback } from './avatar'
import { Input } from './input'
import { Separator } from './separator'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: 'Search use cases', 'aria-label': 'Search use cases' },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }

export const OtherPrimitives: Story = {
  name: 'Avatar and Separator',
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      <div className="flex gap-3">
        <Avatar size="sm">
          <AvatarFallback>JE</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>PN</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>SO</AvatarFallback>
        </Avatar>
      </div>
      <Separator />
      <p className="text-sm text-muted-foreground">
        Separators divide related groups of content.
      </p>
    </div>
  ),
}
