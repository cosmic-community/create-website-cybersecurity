'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import StatusBadge from '@/components/StatusBadge'
import { formatDate } from '@/lib/utils'
import type { Certificate } from '@/types'

export default function CertificateValidator() {
  const searchParams = useSearchParams()
  const initialId = searchParams.get('id') || ''
  const [certId, setCertId] = useState(initialId)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [certificate, setCertificate] = useState<Certificate | null>(null)
  const [error, setError] = useState('')

  const validate = async (id: string) => {
    if (!id.trim()) {
      setError('Please enter a certificate ID')
      return
    }
    setLoading(true)
    setError('')
    setCertificate(null)
    setSearched(true)
    try {
      const res = await fetch(
        `/api/certificates/validate?id=${encodeURIComponent(id.trim())}`
      )
      const data = await res.json()
      if (res.ok && data.certificate) {
        setCertificate(data.certificate as Certificate)
      } else {
        setCertificate(null)
      }
    } catch (e) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialId) {
      validate(initialId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    validate(certId)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
          placeholder="Enter Certificate ID (e.g. CS-ISO-27001-2024-0042)"
          className="flex-grow px-4 py-3 rounded-lg bg-surface border border-border text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
        />
        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-60">
          {loading ? 'Verifying...' : 'Verify'}
        </button>
      </form>

      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm mb-6">
          {error}
        </div>
      )}

      {searched && !loading && !certificate && !error && (
        <div className="card p-8 text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            Certificate Not Found
          </h3>
          <p className="text-muted">
            No valid certificate was found for this ID. Please double-check and try again.
          </p>
        </div>
      )}

      {certificate && (
        <CertificateResult certificate={certificate} />
      )}
    </div>
  )
}

function CertificateResult({ certificate }: { certificate: Certificate }) {
  const m = certificate.metadata
  const status = String(m?.status_value || '')
  const isActive = status.toLowerCase() === 'active' || status.toLowerCase() === 'valid'
  const badge = m?.badge_image
  const doc = m?.certificate_document

  return (
    <div className="card overflow-hidden animate-fade-in">
      <div
        className={`p-6 border-b border-border ${
          isActive ? 'bg-primary/5' : 'bg-surface-light'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{isActive ? '✅' : '⚠️'}</span>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                {isActive ? 'Certificate Verified' : 'Certificate Status'}
              </h3>
              <p className="text-sm text-muted">This certificate is on record.</p>
            </div>
          </div>
          {status && <StatusBadge status={status} />}
        </div>
      </div>

      <div className="p-6 space-y-4">
        {badge && (
          <div className="flex justify-center mb-4">
            <img
              src={`${badge.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
              alt="Certificate Badge"
              width={120}
              height={120}
              className="w-28 h-28 object-contain"
            />
          </div>
        )}
        <DetailRow label="Certificate ID" value={String(m?.certificate_id || '')} mono />
        <DetailRow label="Standard" value={String(m?.certification_standard || '')} />
        <DetailRow label="Organization" value={String(m?.organization_name || '')} />
        <DetailRow label="Scope" value={String(m?.scope || '')} />
        <DetailRow label="Issued By" value={String(m?.issued_by || '')} />
        <DetailRow label="Issue Date" value={formatDate(m?.issue_date)} />
        <DetailRow label="Expiry Date" value={formatDate(m?.expiry_date)} />

        {doc && (
          <a
            href={doc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full mt-4"
          >
            View Certificate Document
          </a>
        )}
      </div>
    </div>
  )
}

function DetailRow({
  label,
  value,
  mono,
}: {
  label: string
  value: string
  mono?: boolean
}) {
  if (!value) return null
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50 last:border-0">
      <span className="text-sm text-muted">{label}</span>
      <span className={`text-sm text-foreground font-medium ${mono ? 'font-mono' : ''}`}>
        {value}
      </span>
    </div>
  )
}