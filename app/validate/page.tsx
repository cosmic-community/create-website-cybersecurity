import type { Metadata } from 'next'
import { Suspense } from 'react'
import CertificateValidator from '@/components/CertificateValidator'

export const metadata: Metadata = {
  title: 'Validate Certificate — CyberShield Security',
  description:
    'Verify the authenticity of any certificate issued by CyberShield Security using its unique ID or QR code.',
}

export default function ValidatePage() {
  return (
    <div className="container-custom py-16">
      <div className="max-w-2xl mx-auto text-center mb-10">
        <div className="text-4xl mb-4">🔐</div>
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Certificate Validation
        </h1>
        <p className="text-muted text-lg">
          Enter a certificate ID or scan its QR code to instantly verify its authenticity
          and current status.
        </p>
      </div>

      <Suspense fallback={<div className="text-center text-muted">Loading...</div>}>
        <CertificateValidator />
      </Suspense>
    </div>
  )
}