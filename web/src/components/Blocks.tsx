import { BlocksRenderer } from '@strapi/blocks-react-renderer'
import type { BlocksContent } from '@strapi/blocks-react-renderer'
import type { RichText } from '#/lib/types'

/** Renders Strapi "blocks" rich text. */
export function Blocks({ content }: { content: RichText | null | undefined }) {
  if (!content?.length) return null
  return (
    <div className="prose-codex">
      <BlocksRenderer content={content as unknown as BlocksContent} />
    </div>
  )
}
