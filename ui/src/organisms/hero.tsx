import * as React from 'react'
import { Container } from '../atoms/container'
import { Heading } from '../atoms/heading'
import { Eyebrow, Text } from '../atoms/text'
import { cn } from '../lib/utils'
import type { ImageAsset } from '../lib/types'

export type HeroProps = {
  title: React.ReactNode
  eyebrow?: string
  lead?: React.ReactNode
  /** Buttons or links. */
  actions?: React.ReactNode
  image?: ImageAsset | null
  className?: string
}

/** Opening band for landing pages (Home Page in the CMS). */
function Hero({ title, eyebrow, lead, actions, image, className }: HeroProps) {
  return (
    <section
      data-slot="hero"
      className={cn(
        'dark relative isolate overflow-hidden bg-inverse text-foreground',
        className,
      )}
    >
      <HeroPattern />
      <Container
        className={cn(
          'grid items-center gap-12 py-section',
          image && 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]',
        )}
      >
        <div className={cn('space-y-6', !image && 'max-w-4xl')}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <Heading level={1} size="display-2xl">
            {title}
          </Heading>
          {lead && (
            <Text size="lead" tone="muted" className="max-w-xl">
              {lead}
            </Text>
          )}
          {actions && (
            <div className="flex flex-wrap gap-3 pt-2">{actions}</div>
          )}
        </div>
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width ?? undefined}
            height={image.height ?? undefined}
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-raised"
          />
        )}
      </Container>
    </section>
  )
}

/** Decorative grid of connected nodes: a quiet reference to interoperable data. */
function HeroPattern() {
  const id = React.useId().replace(/:/g, '')
  return (
    <svg
      aria-hidden
      className="absolute inset-0 -z-10 h-full w-full opacity-[0.18]"
    >
      <defs>
        <pattern
          id={`${id}-grid`}
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M56 0H0v56"
            fill="none"
            stroke="var(--color-navy-400)"
            strokeWidth="1"
          />
          <circle cx="0" cy="0" r="2" fill="var(--color-ember-400)" />
        </pattern>
        <radialGradient id={`${id}-fade`} cx="85%" cy="20%" r="80%">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={`url(#${id}-grid)`}
        mask={`url(#${id}-mask)`}
      />
    </svg>
  )
}

export { Hero, HeroPattern }
