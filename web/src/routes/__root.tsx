import {
  HeadContent,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import {
  Button,
  Container,
  Heading,
  Link,
  LinkProvider,
  PageShell,
  SiteFooter,
  SiteHeader,
  Text,
} from '@codex/ui'
import { RouterLink } from '#/components/RouterLink'
import { footerColumns, siteNav } from '#/components/site'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'CodeX | HL7 FHIR Accelerator' },
      {
        name: 'description',
        content:
          'CodeX is an HL7 FHIR Accelerator building interoperable data exchange for cancer care and research.',
      },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <Container className="space-y-4 py-section">
      <Heading level={1} size="display-lg">
        Page not found
      </Heading>
      <Text tone="muted">
        The page you were looking for has moved or no longer exists.
      </Text>
      <Button asChild variant="outline">
        <Link href="/" variant="plain">
          Back home
        </Link>
      </Button>
    </Container>
  ),
  errorComponent: ({ error }) => (
    <Container className="space-y-4 py-section">
      <Heading level={1} size="display-lg">
        Something went wrong
      </Heading>
      <Text tone="muted">
        {error instanceof Error ? error.message : String(error)}
      </Text>
      <Text size="sm" tone="muted">
        Is the CMS running? Try `make ps` and `make logs s=cms`.
      </Text>
    </Container>
  ),
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <LinkProvider component={RouterLink}>
          <PageShell
            header={<SiteHeader nav={siteNav} currentPath={pathname} />}
            footer={<SiteFooter columns={footerColumns} />}
          >
            {children}
          </PageShell>
        </LinkProvider>
        <TanStackDevtools
          config={{ position: 'bottom-right' }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
