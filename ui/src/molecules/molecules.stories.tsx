import { Button } from '../atoms/button'
import { Link } from '../atoms/link'
import { Breadcrumb } from './breadcrumb'
import { Callout } from './callout'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './card'
import { PersonChip } from './person-chip'
import { Prose } from './prose'
import { ResourceLink } from './resource-link'
import { SectionHeading } from './section-heading'
import { StageBadge } from './stage-badge'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Molecules/Overview',
  parameters: {
    docs: {
      description: {
        component:
          'Molecules combine atoms into small, reusable units. Each is also exported individually.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const StageBadges: Story = {
  render: () => (
    <div className="flex gap-3">
      <StageBadge stage="discovery" />
      <StageBadge stage="planning" />
      <StageBadge stage="execution" />
    </div>
  ),
}

export const PersonChips: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      <PersonChip name="Jordan Ellis" role="Executive Director" size="sm" />
      <PersonChip name="Priya Natarajan" role="Chair, Steering Committee" />
      <PersonChip name="Sam Okafor" role="Technical Director" size="lg" />
    </div>
  ),
}

export const ResourceLinks: Story = {
  render: () => (
    <div className="grid max-w-xl gap-3">
      <ResourceLink
        type="implementation-guide"
        title="mCODE Implementation Guide"
        href="https://hl7.org/fhir/us/mcode/"
        summary="Minimal Common Oncology Data Elements: the core FHIR profiles for cancer data."
      />
      <ResourceLink
        type="white-paper"
        title="Why structured oncology data matters"
        href="/resources/white-paper"
      />
      <ResourceLink
        type="tool"
        title="Reference implementation"
        href="https://github.com/"
      />
    </div>
  ),
}

export const Callouts: Story = {
  render: () => (
    <div className="grid max-w-xl gap-3">
      <Callout title="Who can join">
        Any organization committed to advancing interoperable oncology data can
        become a member.
      </Callout>
      <Callout tone="tip" title="Tip">
        Start with the use case overview to see where your organization fits.
      </Callout>
      <Callout tone="warning" title="Ballot deadline">
        Comments on the draft guide close on March 1.
      </Callout>
    </div>
  ),
}

export const Breadcrumbs: Story = {
  render: () => (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Use cases', href: '/use-cases' },
      ]}
      current="Radiation Therapy Treatment Data"
    />
  ),
}

export const SectionHeadings: Story = {
  render: () => (
    <SectionHeading
      eyebrow="Latest"
      title="News and announcements"
      intro="Updates from CodeX members, connectathons and the wider FHIR community."
      action={
        <Button asChild variant="outline">
          <Link href="/news" variant="plain">
            All news
          </Link>
        </Button>
      }
    />
  ),
}

export const Cards: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Membership</CardTitle>
        <CardDescription>
          Shape the standards that shape cancer care.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm">
        Members join use case teams, vote on priorities and test at
        connectathons.
      </CardContent>
    </Card>
  ),
}

export const LongFormProse: Story = {
  name: 'Prose',
  render: () => (
    <Prose>
      <h2>Our approach</h2>
      <p>
        CodeX brings together health systems, payers, vendors and researchers to
        build and test <a href="#">FHIR-based</a> solutions for real problems in
        oncology.
      </p>
      <ul>
        <li>Identify a high-value use case</li>
        <li>Define the data with an implementation guide</li>
        <li>Pilot it in production settings</li>
      </ul>
      <blockquote>
        Standards only matter when they are used. CodeX exists to close that
        gap.
      </blockquote>
      <h3>Technical details</h3>
      <p>
        Profiles build on <code>mCODE</code> and US Core.
      </p>
    </Prose>
  ),
}
