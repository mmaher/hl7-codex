import * as React from 'react'

export type LinkComponentProps = Omit<React.ComponentProps<'a'>, 'href'> & {
  href: string
}

function Anchor(props: LinkComponentProps) {
  return <a {...props} />
}

const LinkContext =
  React.createContext<React.ComponentType<LinkComponentProps>>(Anchor)

/**
 * Lets the app supply its router's link (e.g. TanStack Router <Link>) for internal links.
 * Components in this library never import a router directly; they render the provided
 * component with an `href`. External links always render a plain <a>.
 */
export function LinkProvider({
  component,
  children,
}: {
  component: React.ComponentType<LinkComponentProps>
  children: React.ReactNode
}) {
  return (
    <LinkContext.Provider value={component}>{children}</LinkContext.Provider>
  )
}

export function useLinkComponent() {
  return React.useContext(LinkContext)
}
