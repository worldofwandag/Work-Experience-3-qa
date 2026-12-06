import { getWeeklyNewCustomers } from '@/lib/calico-api'

// Fetches its own data, so the page can show the summary while this chart loads.
export default async function WeeklyChart() {
  const data = await getWeeklyNewCustomers()

  const max = Math.max(...data.map((point) => point.newCustomers), 1)

  return (
    <section className="panel">
      <h2>New customers by week</h2>
      <div className="bars">
        {data.map((point) => (
          <div className="bars__col" key={point.week}>
            <span>{point.newCustomers}</span>
            <span className="bars__bar" style={{ height: `${(point.newCustomers / max) * 100}%` }} />
            <span>W{point.week}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
