// app/services/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getService, getServices } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { parseFeatures } from '@/lib/utils'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getService(slug)
  if (!service) return { title: 'Service Not Found' }

  const seoTitle =
    getMetafieldValue(service.metadata?.seo_title) ||
    getMetafieldValue(service.metadata?.title) ||
    service.title
  const description = getMetafieldValue(service.metadata?.meta_description)

  return {
    title: `${seoTitle} — CyberShield Security`,
    description: description || undefined,
    keywords: getMetafieldValue(service.metadata?.keywords) || undefined,
  }
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const title = getMetafieldValue(service.metadata?.title) || service.title
  const summary = getMetafieldValue(service.metadata?.summary)
  const icon = getMetafieldValue(service.metadata?.icon_emoji) || '🔒'
  const fullDescription = getMetafieldValue(service.metadata?.full_description)
  const features = parseFeatures(service.metadata?.key_features)
  const image = service.metadata?.featured_image
  const structuredData = getMetafieldValue(service.metadata?.structured_data)

  return (
    <article>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      )}

      {image && (
        <div className="relative h-64 md:h-96 overflow-hidden">
          <img
            src={`${image.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={title}
            width={1000}
            height={400}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
      )}

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-4xl mb-4">{icon}</div>
          <h1 className="text-4xl font-bold text-foreground mb-4">{title}</h1>
          {summary && <p className="text-xl text-muted mb-8">{summary}</p>}

          {fullDescription && (
            <div
              className="prose prose-invert prose-headings:text-foreground prose-p:text-muted prose-a:text-primary max-w-none mb-10"
              dangerouslySetInnerHTML={{ __html: fullDescription }}
            />
          )}

          {features.length > 0 && (
            <div className="card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Key Features</h2>
              <ul className="space-y-3">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span className="text-muted">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}