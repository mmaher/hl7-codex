import type * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../lib/utils'
import type { VariantProps } from 'class-variance-authority'

const containerVariants = cva('mx-auto w-full px-gutter', {
  variants: {
    width: {
      content: 'max-w-content',
      prose: 'max-w-[calc(var(--container-prose)+2*var(--spacing-gutter))]',
      full: '',
    },
  },
  defaultVariants: { width: 'content' },
})

/** Centers content and applies the page gutter. */
function Container({
  width,
  className,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof containerVariants>) {
  return (
    <div
      data-slot="container"
      className={cn(containerVariants({ width }), className)}
      {...props}
    />
  )
}

const sectionVariants = cva('py-section', {
  variants: {
    tone: {
      default: 'bg-background text-foreground',
      subtle: 'bg-subtle text-foreground',
      // `dark` re-scopes every semantic token, so children need no inverse-specific styles.
      inverse: 'dark bg-inverse text-foreground',
    },
  },
  defaultVariants: { tone: 'default' },
})

/** A full-width page band with the standard vertical rhythm. */
function Section({
  tone,
  className,
  ...props
}: React.ComponentProps<'section'> & VariantProps<typeof sectionVariants>) {
  return (
    <section
      data-slot="section"
      data-tone={tone ?? 'default'}
      className={cn(sectionVariants({ tone }), className)}
      {...props}
    />
  )
}

export { Container, Section, containerVariants, sectionVariants }
