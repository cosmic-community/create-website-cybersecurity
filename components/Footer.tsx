import Link from 'next/link'
import type { SiteSettings } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const companyName =
    getMetafieldValue(settings?.metadata?.company_name) || 'CyberShield Security'
  const tagline = getMetafieldValue(settings?.metadata?.tagline)
  const email = getMetafieldValue(settings?.metadata?.contact_email)
  const phone = getMetafieldValue(settings?.metadata?.contact_phone)
  const address = getMetafieldValue(settings?.metadata?.address)
  const linkedin = getMetafieldValue(settings?.metadata?.linkedin_url)
  const twitter = getMetafieldValue(settings?.metadata?.twitter_url)

  return (
    <footer className="border-t border-border bg-surface mt-20">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🛡️</span>
              <span className="text-xl font-bold text-foreground">{companyName}</span>
            </Link>
            {tagline && <p className="text-muted max-w-sm">{tagline}</p>}
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted">
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/insights" className="hover:text-primary transition-colors">Insights</Link></li>
              <li><Link href="/certificates" className="hover:text-primary transition-colors">Certificates</Link></li>
              <li><Link href="/validate" className="hover:text-primary transition-colors">Validate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted text-sm">
              {email && <li>{email}</li>}
              {phone && <li>{phone}</li>}
              {address && <li>{address}</li>}
            </ul>
            <div className="flex gap-4 mt-4">
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors">
                  LinkedIn
                </a>
              )}
              {twitter && (
                <a href={twitter} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors">
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}