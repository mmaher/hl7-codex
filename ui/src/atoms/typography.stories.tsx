import { Heading } from './heading'
import { Eyebrow, Text } from './text'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Atoms/Heading',
  component: Heading,
  tags: ['autodocs'],
  args: {
    children: 'Accelerating interoperable cancer data',
    level: 2,
    size: 'display-lg',
  },
  argTypes: {
    size: {
      control: 'select',
      options: [
        'display-2xl',
        'display-xl',
        'display-lg',
        'display-md',
        'xl',
        'lg',
        'md',
        'sm',
      ],
    },
    level: { control: 'select', options: [1, 2, 3, 4, 5, 6] },
  },
  parameters: {
    docs: {
      description: {
        component:
          '`level` sets the HTML element for document structure; `size` sets how it looks. Display sizes use the serif face.',
      },
    },
  },
} satisfies Meta<typeof Heading>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Scale: Story = {
  render: () => (
    <div className="space-y-4">
      {(
        [
          'display-2xl',
          'display-xl',
          'display-lg',
          'display-md',
          'xl',
          'lg',
          'md',
          'sm',
        ] as const
      ).map((size) => (
        <Heading key={size} level={2} size={size}>
          {size}: Better data, better care
        </Heading>
      ))}
    </div>
  ),
}

export const WithEyebrowAndText: Story = {
  render: () => (
    <div className="max-w-2xl space-y-3">
      <Eyebrow>Use cases</Eyebrow>
      <Heading level={2} size="display-md">
        From discovery to execution
      </Heading>
      <Text size="lead" tone="muted">
        CodeX members work together on use cases that move standardized oncology
        data into real-world practice.
      </Text>
      <Text>
        Body text sits at 16px with relaxed leading for comfortable reading.
      </Text>
      <Text size="sm" tone="muted">
        Small text is for metadata and captions.
      </Text>
    </div>
  ),
}
