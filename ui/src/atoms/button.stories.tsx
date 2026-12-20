import { ArrowRight, Download } from 'lucide-react'
import { Button } from './button'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Get involved' },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'brand',
        'secondary',
        'outline',
        'ghost',
        'link',
        'destructive',
      ],
    },
    size: { control: 'select', options: ['xs', 'sm', 'default', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'shadcn Button with CodeX tokens. Use `brand` for the single most important action on a view, `default` for primary actions, and `outline` or `ghost` for the rest.',
      },
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Brand: Story = {
  args: { variant: 'brand', children: 'Join CodeX' },
}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Ghost: Story = { args: { variant: 'ghost' } }
export const WithIcon: Story = {
  args: {
    children: (
      <>
        Explore use cases <ArrowRight />
      </>
    ),
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="brand">Brand</Button>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="outline" size="icon" aria-label="Download">
        <Download />
      </Button>
    </div>
  ),
}
