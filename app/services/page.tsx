import type { Metadata } from 'next'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Services — CyberShield Security',
  description:
    'Explore our comprehensive cybersecurity services including risk analytics, compliance, and threat intelligence.',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="container-custom py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">Our Services</h1>
        <p className="text-muted text-lg">
          End-to-end cybersecurity solutions designed to protect, detect, and respond.
        </p>
      </div>

      {services.length === 0 ? (
        <p className="text-muted">No services available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}