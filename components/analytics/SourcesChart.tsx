import { getCustomerSources } from '@/lib/calico-api'

// Fetches its own data, so the page can show the summary while this chart loads.
export default async function SourcesChart() {
  const data = await getCustomerSources()

  const max = Math.max(...data.map((point) => point.customers), 1)

  return (
    <section className="panel">
      <h2>Where they came from</h2>
      <ul className="hbars">
        {data.map((point) => (
          <li key={point.source}>
            <span>{point.source}</span>
            <span className="hbars__track">
              <span className="hbars__fill" style={{ width: `${(point.customers / max) * 100}%` }} />
            </span>
            <span>{point.customers}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
