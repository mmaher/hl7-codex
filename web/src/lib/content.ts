/**
 * Server functions that load content from Strapi.
 * Route loaders call these; they run on the server during SSR and via RPC on client navigation.
 */
import { createServerFn } from '@tanstack/react-start'
import { notFound } from '@tanstack/react-router'
import { strapiFetch } from './strapi'
import type { HomePage, Organization, Person, Post, StoryPage, UseCase } from './types'

export const getHomePage = createServerFn({ method: 'GET' }).handler(async () => {
  const [home, posts, useCases] = await Promise.all([
    strapiFetch<HomePage | null>('home-page').catch(() => ({ data: null })),
    strapiFetch<Post[]>('posts', {
      sort: 'publishedDate:desc',
      'pagination[pageSize]': 3,
      populate: 'cover',
    }),
    strapiFetch<UseCase[]>('use-cases', { sort: 'sortOrder:asc', 'pagination[pageSize]': 100 }),
  ])
  return { home: home.data, posts: posts.data, useCases: useCases.data }
})

export const getPosts = createServerFn({ method: 'GET' }).handler(async () => {
  const res = await strapiFetch<Post[]>('posts', {
    sort: 'publishedDate:desc',
    'pagination[pageSize]': 50,
    populate: 'cover',
  })
  return res.data
})

export const getPost = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const res = await strapiFetch<Post[]>('posts', {
      'filters[slug][$eq]': slug,
      populate: 'cover',
    })
    const post = res.data.at(0)
    if (!post) throw notFound()
    return post
  })

export const getUseCases = createServerFn({ method: 'GET' }).handler(async () => {
  const res = await strapiFetch<UseCase[]>('use-cases', {
    sort: 'sortOrder:asc',
    'pagination[pageSize]': 100,
  })
  return res.data
})

export const getUseCase = createServerFn({ method: 'GET' })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const res = await strapiFetch<UseCase[]>('use-cases', {
      'filters[slug][$eq]': slug,
      'populate[0]': 'cover',
      'populate[1]': 'resources',
    })
    const useCase = res.data.at(0)
    if (!useCase) throw notFound()
    return useCase
  })

export const getCommunity = createServerFn({ method: 'GET' }).handler(async () => {
  const [people, orgs] = await Promise.all([
    strapiFetch<Person[]>('people', {
      sort: 'sortOrder:asc',
      'populate[0]': 'photo',
      'populate[1]': 'organization',
      'pagination[pageSize]': 100,
    }),
    strapiFetch<Organization[]>('organizations', {
      sort: 'name:asc',
      populate: 'logo',
      'pagination[pageSize]': 200,
    }),
  ])
  return { people: people.data, organizations: orgs.data }
})

export const getStoryPage = createServerFn({ method: 'GET' }).handler(async () => {
  const res = await strapiFetch<StoryPage | null>('story-page').catch(() => ({ data: null }))
  return res.data
})
