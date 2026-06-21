import type { Metadata } from 'next'
import InsightCard from '@/components/InsightCard'
import { getInsights } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Insights — CyberShield Security',
  description:
    'Latest cybersecurity insights, threat intelligence, and industry analysis from our experts.',
}

export default async function InsightsPage() {
  const insights = await getInsights()

  return (
    <div className="container-custom py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="text-4xl font-bold text-foreground mb-4">Insights</h1>
        <p className="text-muted text-lg">
          Threat intelligence, research, and analysis from our security experts.
        </p>
      </div>

      {insights.length === 0 ? (
        <p className="text-muted">No insights available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      )}
    </div>
  )
}