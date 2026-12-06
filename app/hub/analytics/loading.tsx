import ChartSkeleton from '@/components/analytics/ChartSkeleton'

// Shows the moment someone navigates to Analytics, until the summary is ready.
export default function AnalyticsLoading() {
  return (
    <>
      <span className="eyebrow">Growth Analytics</span>
      <h1>How you&rsquo;re pacing</h1>
      <div aria-busy="true" aria-label="Loading summary">
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--line" />
      </div>
      <div className="chart-grid">
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    </>
  )
}
