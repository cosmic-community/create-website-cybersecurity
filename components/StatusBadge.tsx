interface StatusBadgeProps {
  status: string
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const normalized = status.toLowerCase()
  let classes = 'bg-muted/20 text-muted'

  if (normalized === 'active' || normalized === 'valid') {
    classes = 'bg-primary/15 text-primary'
  } else if (normalized === 'expired') {
    classes = 'bg-yellow-500/15 text-yellow-400'
  } else if (normalized === 'revoked') {
    classes = 'bg-red-500/15 text-red-400'
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${classes}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}