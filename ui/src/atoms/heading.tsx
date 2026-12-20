import type * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../lib/utils'
import type { VariantProps } from 'class-variance-authority'

const headingVariants = cva('text-balance', {
  variants: {
    size: {
      'display-2xl': 'font-serif text-display-2xl font-semibold',
      'display-xl': 'font-serif text-display-xl font-semibold',
      'display-lg': 'font-serif text-display-lg font-semibold',
      'display-md': 'font-serif text-display-md font-semibold',
      xl: 'text-2xl font-semibold tracking-tight',
      lg: 'text-xl font-semibold tracking-tight',
      md: 'text-lg font-semibold',
      sm: 'text-base font-semibold',
    },
  },
  defaultVariants: { size: 'display-lg' },
})

type Level = 1 | 2 | 3 | 4 | 5 | 6

export type HeadingProps = React.ComponentProps<'h2'> &
  VariantProps<typeof headingVariants> & {
    /** Semantic level (h1-h6). Independent of the visual `size`. */
    level?: Level
  }

/** Headings separate document structure (`level`) from visual size (`size`). */
function Heading({ level = 2, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const
  return (
    <Tag
      data-slot="heading"
      className={cn(headingVariants({ size }), className)}
      {...props}
    />
  )
}

export { Heading, headingVariants }
