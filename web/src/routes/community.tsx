import { createFileRoute } from '@tanstack/react-router'
import {
  Container,
  MemberGrid,
  OrganizationLogoWall,
  Section,
  SectionHeading,
} from '@codex/ui'
import { getCommunity } from '#/lib/content'
import { toMemberProfile, toOrganizationLogo } from '#/lib/adapters'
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
    <>
      <Section>
        <Container className="space-y-16">
          <SectionHeading
            level={1}
            eyebrow="Community"
            title="The people behind CodeX"
            intro="Health systems, researchers, technology companies and patient advocates working together."
          />
          {GROUPS.map(({ key, label }) => {
            const members = people.filter((p) => p.group === key)
            if (!members.length) return null
            return (
              <div key={key} className="space-y-6">
                <h2 className="font-serif text-2xl font-semibold">{label}</h2>
                <MemberGrid members={members.map(toMemberProfile)} />
              </div>
            )
          })}
        </Container>
      </Section>
      {organizations.length > 0 && (
        <Section tone="subtle">
          <Container>
            <OrganizationLogoWall
              label="Member organizations"
              organizations={organizations.map(toOrganizationLogo)}
            />
          </Container>
        </Section>
      )}
    </>
  )
}
