// app/insights/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getInsight } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const insight = await getInsight(slug)
  if (!insight) return { title: 'Insight Not Found' }

  const seoTitle =
    getMetafieldValue(insight.metadata?.seo_title) ||
    getMetafieldValue(insight.metadata?.title) ||
    insight.title
  const description = getMetafieldValue(insight.metadata?.meta_description)
  const ogImage = insight.metadata?.og_image || insight.metadata?.featured_image

  return {
    title: `${seoTitle} — CyberShield Security`,
    description: description || undefined,
    keywords: getMetafieldValue(insight.metadata?.keywords) || undefined,
    openGraph: ogImage
      ? {
          images: [`${ogImage.imgix_url}?w=1200&h=630&fit=crop&auto=format,compress`],
        }
      : undefined,
  }
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params
  const insight = await getInsight(slug)

  if (!insight) {
    notFound()
  }

  const title = getMetafieldValue(insight.metadata?.title) || insight.title
  const author = getMetafieldValue(insight.metadata?.author)
  const content = getMetafieldValue(insight.metadata?.content)
  const image = insight.metadata?.featured_image
  const date = formatDate(insight.metadata?.publish_date)
  const articleSchema = getMetafieldValue(insight.metadata?.article_schema)
  const category = insight.metadata?.category
  const categoryName = category
    ? getMetafieldValue(category.metadata?.name) || category.title
    : ''

  return (
    <article>
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: articleSchema }}
        />
      )}

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          {categoryName && (
            <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4">
              {categoryName}
            </span>
          )}
          <h1 className="text-4xl font-bold text-foreground mb-4">{title}</h1>
          <div className="flex items-center gap-3 text-sm text-muted mb-8">
            {author && <span>By {author}</span>}
            {author && date && <span>•</span>}
            {date && <span>{date}</span>}
          </div>

          {image && (
            <div className="rounded-xl overflow-hidden mb-10">
              <img
                src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
                alt={title}
                width={800}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {content && (
            <div
              className="prose prose-invert prose-headings:text-foreground prose-p:text-muted prose-a:text-primary prose-strong:text-foreground max-w-none"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          )}
        </div>
      </div>
    </article>
  )
}