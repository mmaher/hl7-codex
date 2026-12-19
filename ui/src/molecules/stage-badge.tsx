import type * as React from 'react'
import { cn } from '../lib/utils'
import type { UseCaseStage } from '../lib/types'

export const stageLabels: Record<UseCaseStage, string> = {
  discovery: 'Discovery',
  planning: 'Planning',
  execution: 'Execution',
}

const stageClasses: Record<UseCaseStage, string> = {
  discovery: 'bg-stage-discovery-subtle text-stage-discovery',
  planning: 'bg-stage-planning-subtle text-stage-planning',
  execution: 'bg-stage-execution-subtle text-stage-execution',
}

export type StageBadgeProps = React.ComponentProps<'span'> & {
  stage: UseCaseStage
}

/** Shows where a use case is in the CodeX lifecycle. Color is never the only signal: the label is always shown. */
function StageBadge({ stage, className, ...props }: StageBadgeProps) {
  return (
    <span
      data-slot="stage-badge"
      data-stage={stage}
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold',
        stageClasses[stage],
        className,
      )}
      {...props}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      <span className="sr-only">Stage: </span>
      {stageLabels[stage]}
    </span>
  )
}

export { StageBadge }
