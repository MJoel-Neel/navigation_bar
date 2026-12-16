import { useState } from 'react'

const chips = ['Tous', 'Navbar', 'Header', 'Sidebar', 'Menu', 'Mega Menu', 'Mobile', 'Dashboard', 'Floating', 'E-commerce', 'SaaS', 'Documentation']

export default function ScrollableHorizontalNav() {
  const [active, setActive] = useState('Tous')
  return (
    <nav aria-label="Navigation horizontale scrollable" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Chips
        </a>
        <div className="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
          <ul className="flex items-center gap-1.5 snap-x">
            {chips.map(c => (
              <li key={c} className="shrink-0 snap-start">
                <button type="button" onClick={() => setActive(c)} aria-pressed={active === c}
                  className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${active === c ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{c}</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}