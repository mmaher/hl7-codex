import { ExternalLink } from 'lucide-react'
import { Button } from '../atoms/button'
import { Container } from '../atoms/container'
import { Heading } from '../atoms/heading'
import { Link } from '../atoms/link'
import { Eyebrow, Text } from '../atoms/text'
import { Breadcrumb } from '../molecules/breadcrumb'
import { StageBadge } from '../molecules/stage-badge'
import { cn } from '../lib/utils'
import { HeroPattern } from './hero'
import type { ImageAsset, LinkItem, UseCaseStage } from '../lib/types'

export type UseCaseHeroProps = {
  title: string
  stage: UseCaseStage
  summary?: string | null
  image?: ImageAsset | null
  /** Link to the use case's Confluence space or project page. */
  projectUrl?: string | null
  breadcrumbs?: Array<LinkItem>
  className?: string
}

/**
 * Header for a use case detail page. Maps to the Strapi "Use Case" type:
 * title, stage, summary, cover and confluenceUrl.
 */
function UseCaseHero({
  title,
  stage,
  summary,
  image,
  projectUrl,
  breadcrumbs,
  className,
}: UseCaseHeroProps) {
  return (
    <section
      data-slot="use-case-hero"
      className={cn(
        'dark relative isolate overflow-hidden bg-inverse text-foreground',
        className,
      )}
    >
      <HeroPattern />
      <Container className="py-14 md:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb items={breadcrumbs} current={title} className="mb-10" />
        )}
        <div
          className={cn(
            'grid items-end gap-10',
            image && 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]',
          )}
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>Use case</Eyebrow>
              <StageBadge stage={stage} />
            </div>
            <Heading level={1} size="display-xl">
              {title}
            </Heading>
            {summary && (
              <Text size="lead" tone="muted" className="max-w-2xl">
                {summary}
              </Text>
            )}
            {projectUrl && (
              <div className="pt-2">
                <Button asChild variant="outline">
                  <Link
                    href={projectUrl}
                    variant="plain"
                    showExternalIcon={false}
                  >
                    Visit the project space
                    <ExternalLink aria-hidden />
                  </Link>
                </Button>
              </div>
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
        </div>
      </Container>
    </section>
  )
}

export { UseCaseHero }
