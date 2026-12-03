import Link from 'next/link'
import { getSession } from '@/lib/session'

const APP_LINKS = [
  { href: '/plan', label: 'My plan' },
  { href: '/analytics', label: 'Growth Analytics' },
]

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <Link className="logo logo--light" href="/">
          <span className="logo-mark" aria-hidden="true" />
          Calico
        </Link>
        <p className="app-sidebar__business">{session.business}</p>
        <nav aria-label="Account">
          <ul>
            {APP_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  )
}
