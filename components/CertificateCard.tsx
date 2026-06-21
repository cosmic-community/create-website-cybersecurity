import Link from 'next/link'
import type { Certificate } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StatusBadge from '@/components/StatusBadge'

interface CertificateCardProps {
  certificate: Certificate
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
  const certId = getMetafieldValue(certificate.metadata?.certificate_id)
  const org = getMetafieldValue(certificate.metadata?.organization_name)
  const standard = getMetafieldValue(certificate.metadata?.certification_standard)
  const status = getMetafieldValue(certificate.metadata?.status_value)
  const badge = certificate.metadata?.badge_image

  return (
    <Link
      href={`/validate?id=${encodeURIComponent(certId)}`}
      className="card group block p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        {badge ? (
          <img
            src={`${badge.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={standard}
            width={60}
            height={60}
            className="w-14 h-14 object-contain"
          />
        ) : (
          <span className="text-3xl">📜</span>
        )}
        {status && <StatusBadge status={status} />}
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
        {standard || certificate.title}
      </h3>
      {org && <p className="text-muted text-sm mb-2">{org}</p>}
      {certId && (
        <p className="text-xs font-mono text-primary/80 break-all">{certId}</p>
      )}
    </Link>
  )
}