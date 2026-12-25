export interface Interpretation {
  source: string
  text: string
}

export interface SourceRef {
  title: string
  reference?: string
  url?: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface BlogPost {
  slug: string
  titleAr: string
  date: string
  /** ISO date-time with offset. Posts with a future publishAt stay hidden until the next rebuild after that time. */
  publishAt?: string
  updatedAt?: string
  category: string
  youtubeUrl?: string
  youtubeId?: string | null
  thumbnailUrl?: string
  excerpt: string
  content: string
  metaTitle: string
  metaDescription: string
  author?: string
  sources?: SourceRef[]
  faq?: FaqItem[]
  relatedDream?: string
}

export interface Dream {
  slug: string
  title: string
  category: string
  summary: string
  interpretations: Interpretation[]
  related: string[]
  metaTitle: string
  metaDescription: string
}
