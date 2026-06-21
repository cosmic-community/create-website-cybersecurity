import Link from 'next/link'
import type { Insight } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import { formatDate } from '@/lib/utils'

interface InsightCardProps {
  insight: Insight
}

export default function InsightCard({ insight }: InsightCardProps) {
  const title = getMetafieldValue(insight.metadata?.title) || insight.title
  const excerpt = getMetafieldValue(insight.metadata?.excerpt)
  const author = getMetafieldValue(insight.metadata?.author)
  const image = insight.metadata?.featured_image
  const category = insight.metadata?.category
  const categoryName = category
    ? getMetafieldValue(category.metadata?.name) || category.title
    : ''
  const date = formatDate(insight.metadata?.publish_date)

  return (
    <Link href={`/insights/${insight.slug}`} className="card group block overflow-hidden">
      {image && (
        <div className="aspect-video overflow-hidden">
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={title}
            width={400}
            height={225}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6">
        {categoryName && (
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
            {categoryName}
          </span>
        )}
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
        {excerpt && <p className="text-muted text-sm line-clamp-3 mb-4">{excerpt}</p>}
        <div className="flex items-center gap-3 text-xs text-muted">
          {author && <span>{author}</span>}
          {author && date && <span>•</span>}
          {date && <span>{date}</span>}
        </div>
      </div>
    </Link>
  )
}