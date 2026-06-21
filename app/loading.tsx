export default function Loading() {
  return (
    <div className="container-custom py-32 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin" />
        <p className="text-muted">Loading...</p>
      </div>
    </div>
  )
}