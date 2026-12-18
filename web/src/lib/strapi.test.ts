import { describe, expect, it } from 'vitest'
import { absolutizeMedia, buildUrl, mediaUrl } from './strapi'

describe('buildUrl', () => {
  it('builds an /api URL with bracketed Strapi params', () => {
    const url = buildUrl('http://cms:1337', 'posts', {
      'filters[slug][$eq]': 'hello-world',
      sort: 'publishedDate:desc',
    })
    const parsed = new URL(url)
    expect(parsed.origin).toBe('http://cms:1337')
    expect(parsed.pathname).toBe('/api/posts')
    expect(parsed.searchParams.get('filters[slug][$eq]')).toBe('hello-world')
    expect(parsed.searchParams.get('sort')).toBe('publishedDate:desc')
  })

  it('skips undefined params and strips leading slashes', () => {
    const url = buildUrl('http://cms:1337', '/use-cases', { populate: undefined })
    expect(url).toBe('http://cms:1337/api/use-cases')
  })
})

describe('mediaUrl', () => {
  it('prefixes relative upload paths with the public Strapi URL', () => {
    expect(mediaUrl('/uploads/logo.png', 'http://localhost:1337')).toBe(
      'http://localhost:1337/uploads/logo.png',
    )
  })

  it('leaves absolute URLs untouched', () => {
    expect(mediaUrl('https://cdn.example.com/a.png', 'http://localhost:1337')).toBe(
      'https://cdn.example.com/a.png',
    )
  })

  it('returns undefined for empty values', () => {
    expect(mediaUrl(null, 'http://localhost:1337')).toBeUndefined()
  })
})

describe('absolutizeMedia', () => {
  it('rewrites nested /uploads urls and leaves other urls alone', () => {
    const input = {
      data: [
        { title: 'A', cover: { url: '/uploads/a.png' }, externalUrl: '/not-media' },
        { title: 'B', cover: null, url: 'https://hl7.org' },
      ],
    }
    expect(absolutizeMedia(input, 'http://localhost:1337')).toEqual({
      data: [
        { title: 'A', cover: { url: 'http://localhost:1337/uploads/a.png' }, externalUrl: '/not-media' },
        { title: 'B', cover: null, url: 'https://hl7.org' },
      ],
    })
  })
})
