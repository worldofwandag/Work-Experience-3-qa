import { getPlanProgress } from '@/lib/calico-api'

// Fetches its own data, so the page can show the summary while this chart loads.
export default async function ProgressChart() {
  const data = await getPlanProgress()

  return (
    <section className="panel">
      <h2>Plan progress</h2>
      <ul className="hbars">
        {data.map((week) => (
          <li key={week.week}>
            <span>Week {week.week}</span>
            <span className="hbars__track">
              <span className="hbars__fill" style={{ width: `${(week.done / week.total) * 100}%` }} />
            </span>
            <span>
              {week.done}/{week.total}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
