import type * as React from 'react'
import { cn } from '../lib/utils'

export type LogoProps = React.ComponentProps<'span'> & {
  /** `wordmark` is "CodeX" alone; `lockup` adds "HL7 FHIR Accelerator". */
  variant?: 'wordmark' | 'lockup'
  /** Use on dark backgrounds. */
  inverse?: boolean
}

/**
 * PLACEHOLDER mark until the official CodeX logo files are supplied (STU-27).
 * Swap the SVG in <LogoMark> and the files in ui/public/brand; the API stays the same.
 */
function Logo({
  variant = 'wordmark',
  inverse,
  className,
  ...props
}: LogoProps) {
  return (
    <span
      data-slot="logo"
      className={cn(
        'inline-flex items-center gap-2.5',
        inverse ? 'text-inverse-foreground' : 'text-primary',
        className,
      )}
      {...props}
    >
      <LogoMark className="size-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.375rem] font-semibold tracking-tight">
          Code<span className="text-brand">X</span>
        </span>
        {variant === 'lockup' && (
          <span
            className={cn(
              'mt-1 text-[0.625rem] font-semibold tracking-[0.12em] uppercase',
              inverse ? 'text-inverse-muted' : 'text-muted-foreground',
            )}
          >
            HL7 FHIR Accelerator
          </span>
        )}
      </span>
    </span>
  )
}

function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <rect width="32" height="32" rx="7" fill="currentColor" />
      <path
        d="M10 10l12 12M22 10L10 22"
        stroke="var(--brand)"
        strokeWidth="3.25"
        strokeLinecap="round"
      />
    </svg>
  )
}

export { Logo, LogoMark }
