export const formatDate = (iso: string | null | undefined) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

export const STAGE_LABELS = {
  discovery: 'In Discovery',
  planning: 'In Planning',
  execution: 'In Execution',
} as const
