'use client'

import { useState } from 'react'
import Link from 'next/link'
import { NAV_LINKS } from './nav-links'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="mobile-menu__button"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      {open && (
        <ul className="mobile-menu__panel" id="mobile-menu-panel">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
