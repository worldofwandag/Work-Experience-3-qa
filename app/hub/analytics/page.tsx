import { Suspense } from 'react'
import { getAnalyticsSummary } from '@/lib/calico-api'
import SummaryCard from '@/components/analytics/SummaryCard'
import WeeklyChart from '@/components/analytics/WeeklyChart'
import SourcesChart from '@/components/analytics/SourcesChart'
import ProgressChart from '@/components/analytics/ProgressChart'
import ChartSkeleton from '@/components/analytics/ChartSkeleton'

export default async function AnalyticsPage() {
  // The summary is quick (about 300ms), so the page waits for it.
  // Each chart fetches its own data and appears when it's ready.
  const summary = await getAnalyticsSummary()

  return (
    <>
      <span className="eyebrow">Growth Analytics</span>
      <h1>How you&rsquo;re pacing</h1>
      <SummaryCard summary={summary} />
      <div className="chart-grid">
        <Suspense fallback={<ChartSkeleton />}>
          <WeeklyChart />
        </Suspense>
        <Suspense fallback={<ChartSkeleton />}>
          <SourcesChart />
        </Suspense>
        <Suspense fallback={<ChartSkeleton />}>
          <ProgressChart />
        </Suspense>
      </div>
    </>
  )
}
