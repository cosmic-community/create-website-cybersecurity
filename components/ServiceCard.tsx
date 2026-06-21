import Link from 'next/link'
import type { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const title =
    getMetafieldValue(service.metadata?.title) || service.title
  const summary = getMetafieldValue(service.metadata?.summary)
  const icon = getMetafieldValue(service.metadata?.icon_emoji) || '🔒'
  const image = service.metadata?.featured_image

  return (
    <Link href={`/services/${service.slug}`} className="card group block overflow-hidden">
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
        <div className="text-3xl mb-3">{icon}</div>
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        {summary && <p className="text-muted text-sm line-clamp-3">{summary}</p>}
        <span className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4">
          Learn more
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  )
}