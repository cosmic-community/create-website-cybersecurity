import { createBucketClient } from '@cosmicjs/sdk'
import type {
  SiteSettings,
  Service,
  Insight,
  Certificate,
  Category,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render metafield values that may be objects
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'site-settings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const settings = response.objects[0] as SiteSettings | undefined
    return settings || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch site settings')
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'services' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Service[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch services')
  }
}

export async function getService(slug: string): Promise<Service | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'services', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return (response.object as Service) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch service')
  }
}

export async function getInsights(): Promise<Insight[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'insights' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const insights = response.objects as Insight[]
    return insights.sort((a, b) => {
      const dateA = new Date(a.metadata?.publish_date || '').getTime()
      const dateB = new Date(b.metadata?.publish_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch insights')
  }
}

export async function getInsight(slug: string): Promise<Insight | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'insights', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return (response.object as Insight) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch insight')
  }
}

export async function getCertificates(): Promise<Certificate[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'certificates' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Certificate[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch certificates')
  }
}

export async function getCertificateById(
  certificateId: string
): Promise<Certificate | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'certificates', 'metadata.certificate_id': certificateId })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const cert = response.objects[0] as Certificate | undefined
    return cert || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch certificate')
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'categories' })
      .props(['id', 'title', 'slug', 'metadata'])
    return response.objects as Category[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch categories')
  }
}