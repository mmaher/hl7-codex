import * as React from 'react'
import { LinkProvider } from '../src/lib/link'
import type { LinkComponentProps } from '../src/lib/link'
import type { Preview } from '@storybook/react-vite'

import './storybook.css'

/** Internal links in stories shouldn't navigate the Storybook iframe. */
function StoryLink({ onClick, ...props }: LinkComponentProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        e.preventDefault()
        onClick?.(e)
      }}
    />
  )
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const dark = context.globals.theme === 'dark'
      React.useEffect(() => {
        document.documentElement.classList.toggle('dark', dark)
      }, [dark])
      return (
        <LinkProvider component={StoryLink}>
          <Story />
        </LinkProvider>
      )
    },
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: { test: 'error' },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Foundations',
          ['Color', 'Typography', 'Spacing & Layout'],
          'Brand',
          ['Voice & Tone', 'Media Assets'],
          'Components',
          'Atoms',
          'Molecules',
          'Organisms',
          'Templates',
        ],
      },
    },
  },
}

export default preview
