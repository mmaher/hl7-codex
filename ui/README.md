# @codex/ui

The CodeX design system: brand guidelines and the React component library for the CodeX website.

- **Docs site:** Storybook, `make storybook` → http://localhost:6006 (or `npm run storybook` from the repo root).
- **Stack:** [shadcn/ui](https://ui.shadcn.com/) components, Tailwind v4, Radix, Lucide icons.
- **Status:** the palette, fonts and logo are a provisional direction until the official CodeX brand is confirmed (Linear STU-27).

## Layout

```
ui/
  src/
    tokens.css        design tokens: palettes, type, spacing, layout, semantic (shadcn) variables
    styles.css        entry stylesheet: Tailwind + fonts + tokens + base + prose
    atoms/            Button, Badge, Input, Avatar, Separator, Heading, Text, Link, Logo, Container/Section
    molecules/        Card, StageBadge, PersonChip, ResourceLink, Callout, Breadcrumb, NavItem, Prose, SectionHeading
    organisms/        UseCaseHero, UseCaseCard/Grid, MemberProfile/Grid, OrganizationLogoWall, NewsCard/List,
                      Hero, CtaBand, SiteHeader, SiteFooter
    templates/        PageShell, ArticleLayout, ListingLayout
    fixtures/         sample content for stories and tests
    lib/              cn(), shared prop types, LinkProvider
  docs/               MDX pages: Introduction, Foundations, Brand, Components
  public/brand/       logo files (placeholders for now)
  .storybook/         Storybook config and CodeX theme
```

## Use it in the website

```css
/* web/src/styles.css */
@import '@codex/ui/styles.css';
```

```tsx
import { LinkProvider, UseCaseHero } from '@codex/ui'
```

Organisms take plain props. Map CMS data in `web/src/lib/adapters.ts`, never inside the library.

## Scripts

| Command | What |
| --- | --- |
| `npm run storybook` | Docs site with hot reload |
| `npm run build-storybook` | Static docs site in `storybook-static/` |
| `npm test` | Renders every story (Vitest, jsdom) |
| `npm run lint` / `typecheck` | ESLint / TypeScript |

## Add a shadcn component

```bash
cd ui && npx shadcn@latest add dialog
```

It lands in `src/atoms/`. Export it from `src/index.ts` and add a story. See the **Components** page in Storybook for the full checklist.
