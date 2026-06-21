import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-custom py-32 text-center">
      <div className="text-6xl mb-6">🛡️</div>
      <h1 className="text-4xl font-bold text-foreground mb-4">Page Not Found</h1>
      <p className="text-muted mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary">
        Back to Home
      </Link>
    </div>
  )
}