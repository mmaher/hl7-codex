/* Helpers for the MDX documentation pages. Not exported from the library. */
import * as React from 'react'

function useCssVar(name: string) {
  const [value, setValue] = React.useState('')
  React.useEffect(() => {
    const read = () =>
      setValue(
        getComputedStyle(document.documentElement)
          .getPropertyValue(name)
          .trim(),
      )
    read()
    const obs = new MutationObserver(read)
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    return () => obs.disconnect()
  }, [name])
  return value
}

export function Swatch({
  token,
  label,
  note,
}: {
  token: string
  label?: string
  note?: string
}) {
  const value = useCssVar(token)
  return (
    <div className="overflow-hidden rounded-lg border bg-card text-card-foreground">
      <div className="h-16 border-b" style={{ background: `var(${token})` }} />
      <div className="space-y-0.5 p-2.5 text-xs">
        <p className="font-semibold">
          {label ?? token.replace(/^--(color-)?/, '')}
        </p>
        <p className="font-mono text-muted-foreground">{value || token}</p>
        {note && <p className="text-muted-foreground">{note}</p>}
      </div>
    </div>
  )
}

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]

export function ColorScale({ name }: { name: string }) {
  return (
    <div className="sb-unstyled my-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">
      {steps.map((s) => (
        <Swatch key={s} token={`--color-${name}-${s}`} label={String(s)} />
      ))}
    </div>
  )
}

export function SemanticSwatches({
  tokens,
}: {
  tokens: Array<{ token: string; use: string }>
}) {
  return (
    <div className="sb-unstyled sb-swatch-grid">
      {tokens.map((t) => (
        <Swatch key={t.token} token={t.token} note={t.use} />
      ))}
    </div>
  )
}

export function Pairing({
  bg,
  fg,
  label,
}: {
  bg: string
  fg: string
  label: string
}) {
  return (
    <div
      className="sb-unstyled flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-semibold"
      style={{ background: `var(${bg})`, color: `var(${fg})` }}
    >
      <span>{label}</span>
      <span className="font-mono text-xs font-normal opacity-80">
        {fg.slice(2)} on {bg.slice(2)}
      </span>
    </div>
  )
}

export function TypeSample({
  label,
  className,
  spec,
  children = 'Accelerating interoperable cancer data',
}: {
  label: string
  className: string
  spec: string
  children?: React.ReactNode
}) {
  return (
    <div className="sb-unstyled grid gap-2 border-b py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:items-baseline">
      <div className="text-xs">
        <p className="font-semibold">{label}</p>
        <p className="font-mono text-muted-foreground">{spec}</p>
      </div>
      <p className={className}>{children}</p>
    </div>
  )
}

export function SpacingScale() {
  const sizes = [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24]
  return (
    <div className="sb-unstyled my-4 space-y-2">
      {sizes.map((s) => (
        <div key={s} className="flex items-center gap-4 text-xs">
          <span className="w-24 font-mono text-muted-foreground">
            {s} · {s * 4}px
          </span>
          <span
            className="h-3 rounded-sm bg-ember-400"
            style={{ width: `calc(var(--spacing) * ${s})` }}
          />
        </div>
      ))}
    </div>
  )
}

export function DoDont({
  doText,
  dontText,
}: {
  doText: React.ReactNode
  dontText: React.ReactNode
}) {
  return (
    <div className="sb-unstyled my-4 grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border-t-4 border-t-stage-execution bg-card p-4 text-sm ring-1 ring-border">
        <p className="mb-2 font-semibold text-stage-execution">Do</p>
        <div className="leading-relaxed">{doText}</div>
      </div>
      <div className="rounded-lg border-t-4 border-t-destructive bg-card p-4 text-sm ring-1 ring-border">
        <p className="mb-2 font-semibold text-destructive">Don’t</p>
        <div className="leading-relaxed">{dontText}</div>
      </div>
    </div>
  )
}

export function AssetCard({
  src,
  title,
  note,
  dark,
}: {
  src: string
  title: string
  note: string
  dark?: boolean
}) {
  return (
    <div className="sb-unstyled overflow-hidden rounded-lg border bg-card">
      <div
        className={`flex h-36 items-center justify-center p-6 ${dark ? 'bg-navy-900' : 'bg-subtle'}`}
      >
        <img src={src} alt={title} className="max-h-full max-w-full" />
      </div>
      <div className="flex items-center justify-between gap-3 p-3 text-xs">
        <div>
          <p className="font-semibold">{title}</p>
          <p className="text-muted-foreground">{note}</p>
        </div>
        <a href={src} download className="font-semibold text-link underline">
          SVG
        </a>
      </div>
    </div>
  )
}
