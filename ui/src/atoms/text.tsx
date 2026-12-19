import type * as React from 'react'
import { cva } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '../lib/utils'
import type { VariantProps } from 'class-variance-authority'

const textVariants = cva('text-pretty', {
  variants: {
    size: {
      lead: 'text-lg leading-relaxed md:text-xl',
      body: 'text-base leading-relaxed',
      sm: 'text-sm leading-normal',
      xs: 'text-xs leading-normal',
    },
    tone: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      inherit: '',
    },
  },
  defaultVariants: { size: 'body', tone: 'default' },
})

export type TextProps = React.ComponentProps<'p'> &
  VariantProps<typeof textVariants> & { asChild?: boolean }

function Text({ size, tone, asChild, className, ...props }: TextProps) {
  const Comp = asChild ? Slot.Root : 'p'
  return (
    <Comp
      data-slot="text"
      className={cn(textVariants({ size, tone }), className)}
      {...props}
    />
  )
}

/** Short uppercase label above a heading, e.g. "Use case" or "News". */
function Eyebrow({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="eyebrow"
      className={cn(
        'text-xs font-semibold tracking-[0.14em] text-brand uppercase',
        className,
      )}
      {...props}
    />
  )
}

export { Text, Eyebrow, textVariants }
