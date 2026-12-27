import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { BlogPost } from '@/lib/types'

const BLOG_DIR = join(process.cwd(), 'data', 'blog')

export function publishedAt(post: BlogPost): string {
  return post.publishAt ?? `${post.date}T00:00:00+00:00`
}

export function isPublished(post: BlogPost, now: Date = new Date()): boolean {
  return new Date(publishedAt(post)).getTime() <= now.getTime()
}

// Throws if the folder can't be read, so a failed re-check on the live site keeps
// the last good page instead of replacing it with an empty one.
function readAll(): BlogPost[] {
  return readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(BLOG_DIR, f), 'utf-8')) as BlogPost)
}

/** Published posts only, newest first. */
export function getPublishedPosts(): BlogPost[] {
  return readAll()
    .filter((p) => isPublished(p))
    .sort((a, b) => publishedAt(b).localeCompare(publishedAt(a)))
}

/** A published post by slug, or null (unpublished posts 404). */
export function getPublishedPost(slug: string): BlogPost | null {
  return getPublishedPosts().find((p) => p.slug === slug) ?? null
}
