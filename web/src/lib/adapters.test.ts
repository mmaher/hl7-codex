import { describe, expect, it } from 'vitest'
import { toMemberProfile, toNewsCard, toUseCaseHero } from './adapters'
import type { Person, Post, UseCase } from './types'

const doc = {
  id: 1,
  documentId: 'abc',
  createdAt: '',
  updatedAt: '',
  publishedAt: '',
}

describe('adapters', () => {
  it('maps a use case to UseCaseHero props', () => {
    const uc: UseCase = {
      ...doc,
      title: 'Registry Reporting',
      slug: 'registry-reporting',
      stage: 'planning',
      summary: 'Summary',
      body: null,
      cover: {
        id: 2,
        url: 'http://cms/uploads/a.png',
        alternativeText: null,
        width: 800,
        height: 600,
      },
      confluenceUrl: 'https://confluence.hl7.org/x',
      sortOrder: 0,
    }
    const props = toUseCaseHero(uc)
    expect(props.stage).toBe('planning')
    expect(props.projectUrl).toBe('https://confluence.hl7.org/x')
    expect(props.image).toEqual({
      src: 'http://cms/uploads/a.png',
      alt: 'Registry Reporting',
      width: 800,
      height: 600,
    })
  })

  it('maps a person, flattening the organization', () => {
    const person: Person = {
      ...doc,
      name: 'Ada Lovelace',
      slug: null,
      photo: null,
      role: 'Chair',
      group: 'leadership',
      bio: null,
      profileUrl: null,
      sortOrder: 0,
      organization: {
        ...doc,
        name: 'Example Org',
        slug: null,
        logo: null,
        type: 'member',
        website: null,
        description: null,
      },
    }
    expect(toMemberProfile(person)).toMatchObject({
      name: 'Ada Lovelace',
      organization: 'Example Org',
      photo: null,
    })
  })

  it('links external posts to their source', () => {
    const post: Post = {
      ...doc,
      title: 'Paper',
      slug: 'paper',
      publishedDate: '2026-01-01',
      category: 'publication',
      summary: null,
      body: null,
      cover: null,
      externalUrl: 'https://journal.example/paper',
      sourceLabel: 'Journal',
      featured: false,
    }
    expect(toNewsCard(post).href).toBe('https://journal.example/paper')
    expect(toNewsCard({ ...post, externalUrl: null }).href).toBe('/news/paper')
  })
})
