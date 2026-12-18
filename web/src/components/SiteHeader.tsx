import { Link } from '@tanstack/react-router'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/news', label: 'News' },
  { to: '/use-cases', label: 'Use Cases' },
  { to: '/community', label: 'Community' },
  { to: '/story', label: 'Our Story' },
] as const

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-xl font-bold text-slate-900">
          CodeX
        </Link>
        <nav className="flex gap-5 text-sm">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/' }}
              className="text-slate-600 hover:text-slate-900"
              activeProps={{ className: 'font-semibold text-slate-900' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
