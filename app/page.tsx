import Link from 'next/link'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import InsightCard from '@/components/InsightCard'
import CertificateCard from '@/components/CertificateCard'
import {
  getSiteSettings,
  getServices,
  getInsights,
  getCertificates,
} from '@/lib/cosmic'

export default async function HomePage() {
  const [settings, services, insights, certificates] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getInsights(),
    getCertificates(),
  ])

  const featuredServices = services.slice(0, 3)
  const featuredInsights = insights.slice(0, 3)
  const featuredCerts = certificates.slice(0, 4)

  return (
    <>
      <Hero settings={settings} />

      {/* Services */}
      {featuredServices.length > 0 && (
        <section className="container-custom py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Our Services</h2>
              <p className="text-muted">Comprehensive cybersecurity solutions for your business.</p>
            </div>
            <Link href="/services" className="hidden sm:inline-flex text-primary font-medium hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      )}

      {/* Certificate Validation CTA */}
      <section className="bg-surface border-y border-border">
        <div className="container-custom py-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-4xl mb-4">🔐</div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Verify a Certificate
            </h2>
            <p className="text-muted mb-8 max-w-xl mx-auto">
              Instantly validate any ISO 27001, PCI DSS 4.0.1, or other certification we&apos;ve
              issued using its unique certificate ID or QR code.
            </p>
            <Link href="/validate" className="btn-primary">
              Validate Now
            </Link>
          </div>
        </div>
      </section>

      {/* Certificates */}
      {featuredCerts.length > 0 && (
        <section className="container-custom py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Certifications</h2>
              <p className="text-muted">Independently issued and verifiable certificates.</p>
            </div>
            <Link href="/certificates" className="hidden sm:inline-flex text-primary font-medium hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCerts.map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        </section>
      )}

      {/* Insights */}
      {featuredInsights.length > 0 && (
        <section className="container-custom py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Latest Insights</h2>
              <p className="text-muted">Threat intelligence and industry analysis.</p>
            </div>
            <Link href="/insights" className="hidden sm:inline-flex text-primary font-medium hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredInsights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}