import { createFileRoute } from '@tanstack/react-router'
import { getCommunity } from '#/lib/content'
import type { Person } from '#/lib/types'

export const Route = createFileRoute('/community')({
  loader: () => getCommunity(),
  head: () => ({ meta: [{ title: 'Community | CodeX' }] }),
  component: Community,
})

const GROUPS: { key: Person['group']; label: string }[] = [
  { key: 'leadership', label: 'Leadership' },
  { key: 'steering-committee', label: 'Steering Committee' },
  { key: 'operating-committee', label: 'Operating Committee' },
  { key: 'staff', label: 'Staff' },
]

function Community() {
  const { people, organizations } = Route.useLoaderData()
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold">Community</h1>

      {GROUPS.map(({ key, label }) => {
        const members = people.filter((p) => p.group === key)
        if (!members.length) return null
        return (
          <section key={key} className="mt-10">
            <h2 className="text-xl font-semibold">{label}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {members.map((person) => (
                <li key={person.documentId} className="rounded-lg border border-slate-200 bg-white p-5">
                  {person.photo && (
                    <img src={person.photo.url} alt="" className="mb-3 h-20 w-20 rounded-full object-cover" />
                  )}
                  <div className="font-semibold">{person.name}</div>
                  {person.role && <div className="text-sm text-slate-600">{person.role}</div>}
                  {person.organization && <div className="text-sm text-slate-500">{person.organization.name}</div>}
                </li>
              ))}
            </ul>
          </section>
        )
      })}

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Organizations</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {organizations.map((org) => (
            <li key={org.documentId} className="rounded-lg border border-slate-200 bg-white p-4">
              {org.website ? (
                <a href={org.website} target="_blank" rel="noreferrer" className="hover:underline">
                  {org.name}
                </a>
              ) : (
                org.name
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
