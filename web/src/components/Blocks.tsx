import { BlocksRenderer } from '@strapi/blocks-react-renderer'
import { Prose } from '@codex/ui'
import type { BlocksContent } from '@strapi/blocks-react-renderer'
import type { RichText } from '#/lib/types'

/** Renders Strapi "blocks" rich text with the design system's long-form styles. */
export function Blocks({ content }: { content: RichText | null | undefined }) {
  if (!content?.length) return null
  return (
    <Prose>
      <BlocksRenderer content={content as unknown as BlocksContent} />
    </Prose>
  )
}
