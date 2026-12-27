import type { MetadataRoute } from 'next'
import taxonomy from '@/data/taxonomy.json'
import { SITE_URL } from '@/lib/config'
import { getPublishedPosts, publishedAt } from '@/lib/posts'

// Re-checked every 5 minutes on the live site, so a post appears within minutes of its publishAt time without a rebuild.
export const revalidate = 300

type TaxNode = {
  slug: string
  level: number
}

const nodes = taxonomy as TaxNode[]
function getBlogEntries(): { slug: string; date: string }[] {
  return getPublishedPosts().map((p) => ({ slug: p.slug, date: p.updatedAt ?? publishedAt(p) }))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const blogEntries = getBlogEntries()

  const homepage: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ]

  const blogListing: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  const blogRoutes: MetadataRoute.Sitemap = blogEntries.map(({ slug, date }) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: new Date(date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const l1Routes: MetadataRoute.Sitemap = nodes
    .filter((n) => n.level === 1)
    .map((n) => ({
      url: `${SITE_URL}/category/${n.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    }))

  const l2Routes: MetadataRoute.Sitemap = nodes
    .filter((n) => n.level === 2)
    .map((n) => ({
      url: `${SITE_URL}/category/${n.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    }))

  const l3Routes: MetadataRoute.Sitemap = nodes
    .filter((n) => n.level === 3)
    .map((n) => ({
      url: `${SITE_URL}/dream/${n.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  return [
    ...homepage,
    ...blogListing,
    ...blogRoutes,
    ...l1Routes,
    ...l2Routes,
    ...l3Routes,
  ]
}
