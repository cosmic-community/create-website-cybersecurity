import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface HeroProps {
  settings: SiteSettings | null
}

export default function Hero({ settings }: HeroProps) {
  const companyName =
    getMetafieldValue(settings?.metadata?.company_name) || 'CyberShield Security'
  const tagline =
    getMetafieldValue(settings?.metadata?.tagline) ||
    'Next-generation cyber risk analytics and enterprise security solutions.'

  return (
    <section className="relative overflow-hidden bg-hero-glow">
      <div className="absolute inset-0 bg-grid-pattern bg-[size:40px_40px] opacity-40" />
      <div className="container-custom relative py-24 md:py-32">
        <div className="max-w-3xl animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Trusted by enterprises worldwide
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-6">
            Quantify and Defend Against{' '}
            <span className="text-primary">Cyber Risk</span>
          </h1>
          <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl">{tagline}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services" className="btn-primary">
              Explore Services
            </Link>
            <Link href="/validate" className="btn-outline">
              Verify a Certificate
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}