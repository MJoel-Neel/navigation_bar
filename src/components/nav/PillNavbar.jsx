import { useState } from 'react'

const links = ['Home', 'Docs', 'Pricing', 'Blog']

export default function PillNavbar() {
  const [active, setActive] = useState('Home')
  return (
    <nav aria-label="Navigation principale" className="w-full px-3 py-3">
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-2 rounded-full border bg-card px-2 py-2 shadow-sm">
        <span className="shrink-0 px-3 text-sm font-semibold">Brand</span>

        <ul className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 sm:flex">
          {links.map(l => (
            <li key={l}>
              <button
                type="button"
                onClick={() => setActive(l)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors ${
                  active === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>

        <button type="button" className="shrink-0 rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground sm:hidden">
          Menu
        </button>
      </div>
    </nav>
  )
}