import { Button } from '../atoms/button'
import { Container } from '../atoms/container'
import { Heading } from '../atoms/heading'
import { Link } from '../atoms/link'
import { Text } from '../atoms/text'
import { cn } from '../lib/utils'
import type { LinkItem } from '../lib/types'

export type CtaBandProps = {
  title: string
  body?: string
  primaryAction: LinkItem
  secondaryAction?: LinkItem
  tone?: 'brand' | 'subtle'
  className?: string
}

/** A closing call to action, e.g. "Join CodeX". */
function CtaBand({
  title,
  body,
  primaryAction,
  secondaryAction,
  tone = 'brand',
  className,
}: CtaBandProps) {
  const brand = tone === 'brand'
  return (
    <section data-slot="cta-band" className={cn('py-section', className)}>
      <Container>
        <div
          className={cn(
            'flex flex-col gap-8 rounded-2xl p-8 md:flex-row md:items-center md:justify-between md:p-12',
            brand ? 'dark bg-inverse text-foreground' : 'border bg-subtle',
          )}
        >
          <div className="max-w-2xl space-y-3">
            <Heading level={2} size="display-md">
              {title}
            </Heading>
            {body && <Text tone="muted">{body}</Text>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button asChild size="lg" variant="brand">
              <Link
                href={primaryAction.href}
                variant="plain"
                showExternalIcon={false}
              >
                {primaryAction.label}
              </Link>
            </Button>
            {secondaryAction && (
              <Button asChild size="lg" variant="outline">
                <Link
                  href={secondaryAction.href}
                  variant="plain"
                  showExternalIcon={false}
                >
                  {secondaryAction.label}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export { CtaBand }
