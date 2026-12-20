import { Button } from '../atoms/button'
import { Link } from '../atoms/link'
import { footerColumns, posts, siteNav, useCases } from '../fixtures'
import { Callout } from '../molecules/callout'
import { Prose } from '../molecules/prose'
import { ResourceLink } from '../molecules/resource-link'
import { SectionHeading } from '../molecules/section-heading'
import { Container, Section } from '../atoms/container'
import { CtaBand } from '../organisms/cta-band'
import { Hero } from '../organisms/hero'
import { NewsList } from '../organisms/news-card'
import { SiteFooter } from '../organisms/site-footer'
import { SiteHeader } from '../organisms/site-header'
import { UseCaseGrid } from '../organisms/use-case-card'
import { UseCaseHero } from '../organisms/use-case-hero'
import { ArticleLayout } from './article-layout'
import { ListingLayout } from './listing-layout'
import { PageShell } from './page-shell'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Templates/Pages',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Templates arrange organisms into full pages. These examples use sample content.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function Shell({
  path,
  children,
}: {
  path: string
  children: React.ReactNode
}) {
  return (
    <PageShell
      header={
        <SiteHeader
          nav={siteNav}
          currentPath={path}
          cta={{ label: 'Join CodeX', href: '/community#join' }}
        />
      }
      footer={<SiteFooter columns={footerColumns} />}
    >
      {children}
    </PageShell>
  )
}

export const Home: Story = {
  render: () => (
    <Shell path="/">
      <Hero
        eyebrow="HL7 FHIR Accelerator"
        title="Better cancer data for better care and research"
        lead="CodeX is a member-driven community putting FHIR to work for patients, clinicians and researchers."
        actions={
          <>
            <Button asChild variant="brand" size="lg">
              <Link href="/community" variant="plain">
                Join CodeX
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/use-cases" variant="plain">
                Explore use cases
              </Link>
            </Button>
          </>
        }
      />
      <Section>
        <Container className="space-y-12">
          <SectionHeading
            eyebrow="Use cases"
            title="From discovery to execution"
            intro="Members pick real problems and solve them together with FHIR."
          />
          <UseCaseGrid items={useCases} />
        </Container>
      </Section>
      <Section tone="subtle">
        <Container className="space-y-12">
          <SectionHeading eyebrow="Latest" title="News and announcements" />
          <NewsList posts={posts} />
        </Container>
      </Section>
      <CtaBand
        title="Help shape the future of oncology data"
        body="Join health systems, researchers and technology partners already working on CodeX use cases."
        primaryAction={{ label: 'Become a member', href: '/community#join' }}
      />
    </Shell>
  ),
}

export const UseCaseDetail: Story = {
  render: () => (
    <Shell path="/use-cases/radiation-therapy-treatment-data">
      <ArticleLayout
        header={
          <UseCaseHero
            title="Radiation Therapy Treatment Data"
            stage="execution"
            summary="Capture a structured summary of radiation treatment at the end of a course so it can travel with the patient across systems."
            projectUrl="https://confluence.hl7.org/"
            breadcrumbs={[
              { label: 'Home', href: '/' },
              { label: 'Use cases', href: '/use-cases' },
            ]}
          />
        }
        aside={
          <>
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Resources
              </p>
              <ResourceLink
                type="implementation-guide"
                title="Radiation Therapy Treatment Data IG"
                href="https://hl7.org/fhir/"
              />
              <ResourceLink
                type="tool"
                title="Reference implementation"
                href="https://github.com/"
              />
            </div>
            <Callout title="Get involved">
              Join the weekly working session to contribute.
            </Callout>
          </>
        }
      >
        <Prose>
          <h2>The challenge</h2>
          <p>
            Radiation treatment summaries are often locked in PDFs, making it
            hard for downstream care teams and registries to use them.
          </p>
          <h2>Our approach</h2>
          <p>
            The team defined a minimal set of FHIR resources that radiation
            oncology systems can produce at the end of a course.
          </p>
          <ul>
            <li>Course summary with dose and fractions</li>
            <li>Treated body sites</li>
            <li>Planned versus delivered treatment</li>
          </ul>
        </Prose>
      </ArticleLayout>
    </Shell>
  ),
}

export const NewsListing: Story = {
  render: () => (
    <Shell path="/news">
      <ListingLayout
        eyebrow="News"
        title="News and announcements"
        intro="Updates from CodeX members, connectathons and the wider FHIR community."
      >
        <NewsList posts={posts} layout="list" />
      </ListingLayout>
    </Shell>
  ),
}
