/**
 * Smoke test: every story renders without throwing.
 * Visual and accessibility checks run in Storybook (Accessibility panel).
 */
import { cleanup, render } from '@testing-library/react'
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { afterEach, describe, expect, it } from 'vitest'
import preview from '../.storybook/preview'
import type { Meta } from '@storybook/react-vite'

setProjectAnnotations(preview)
afterEach(cleanup)

const modules = import.meta.glob<{ default: Meta }>('./**/*.stories.tsx', {
  eager: true,
})

for (const [path, mod] of Object.entries(modules)) {
  describe(path, () => {
    const stories = composeStories(mod)
    for (const [name, Story] of Object.entries<React.ComponentType>(stories)) {
      it(`renders ${name}`, () => {
        const { container } = render(<Story />)
        expect(container.firstChild).not.toBeNull()
      })
    }
  })
}
