/**
 * Minimal Strapi 5 REST client.
 * Runs on the server only (inside TanStack Start server functions), so it can
 * use the internal Docker URL and an optional API token.
 */

export type StrapiParams = Record<string, string | number | boolean | undefined>

export interface StrapiMeta {
  pagination?: { page: number; pageSize: number; pageCount: number; total: number }
}

export interface StrapiResponse<T> {
  data: T
  meta: StrapiMeta
}

export class StrapiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message)
    this.name = 'StrapiError'
  }
}

/** Build `/api/<path>?<query>` using Strapi's bracket syntax, e.g. `filters[slug][$eq]`. */
export function buildUrl(baseUrl: string, path: string, params: StrapiParams = {}): string {
  const url = new URL(`/api/${path.replace(/^\/+/, '')}`, baseUrl)
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value))
  }
  return url.toString()
}

/** Turn a Strapi media `url` (often relative, e.g. `/uploads/x.png`) into one the browser can load. */
export function mediaUrl(url: string | undefined | null, publicBaseUrl: string): string | undefined {
  if (!url) return undefined
  if (/^https?:\/\//.test(url)) return url
  return new URL(url, publicBaseUrl).toString()
}

function config() {
  return {
    baseUrl: process.env.STRAPI_URL ?? 'http://localhost:1337',
    publicUrl: process.env.PUBLIC_STRAPI_URL ?? 'http://localhost:1337',
    token: process.env.STRAPI_API_TOKEN || undefined,
  }
}

export async function strapiFetch<T>(path: string, params?: StrapiParams): Promise<StrapiResponse<T>> {
  const { baseUrl, token } = config()
  const res = await fetch(buildUrl(baseUrl, path, params), {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  })
  if (!res.ok) {
    throw new StrapiError(`Strapi ${res.status} for ${path}`, res.status)
  }
  const json = (await res.json()) as StrapiResponse<T>
  return absolutizeMedia(json, config().publicUrl)
}

/**
 * Strapi returns media as `{ url: "/uploads/..." }`. Rewrite those to absolute public URLs on the
 * server so components can use them directly (the browser can't reach the internal Docker host).
 */
export function absolutizeMedia<T>(value: T, publicBaseUrl: string): T {
  if (Array.isArray(value)) return value.map((v) => absolutizeMedia(v, publicBaseUrl)) as T
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) {
      out[k] =
        k === 'url' && typeof v === 'string' && v.startsWith('/uploads/')
          ? mediaUrl(v, publicBaseUrl)
          : absolutizeMedia(v, publicBaseUrl)
    }
    return out as T
  }
  return value
}
