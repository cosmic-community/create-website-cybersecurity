import type { Metadata } from 'next'
import Link from 'next/link'
import CertificateCard from '@/components/CertificateCard'
import { getCertificates } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Certificates — CyberShield Security',
  description:
    'View and validate our issued certifications including ISO 27001, PCI DSS 4.0.1, and more.',
}

export default async function CertificatesPage() {
  const certificates = await getCertificates()

  return (
    <div className="container-custom py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">Certifications</h1>
        <p className="text-muted text-lg mb-6">
          Browse our independently issued certificates. Each certificate is uniquely
          identifiable and verifiable.
        </p>
        <Link href="/validate" className="btn-primary">
          Validate a Certificate
        </Link>
      </div>

      {certificates.length === 0 ? (
        <p className="text-muted">No certificates available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} certificate={cert} />
          ))}
        </div>
      )}
    </div>
  )
}