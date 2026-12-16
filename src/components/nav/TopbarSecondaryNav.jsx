import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, ChevronDown, Search } from 'lucide-react'

const primary = ['Accueil', 'Produits', 'Solutions', 'Tarifs']
const secondary = ['Vue d’ensemble', 'Fonctionnalités', 'Intégrations', 'Tarifs', 'FAQ']

export default function TopbarSecondaryNav({ children }) {
  const [active, setActive] = useState('Vue d’ensemble')

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 border-b border-border bg-card">
        <div className="flex h-14 items-center justify-between gap-3 px-4">
          <a href="#" className="flex items-center gap-2 font-semibold">
            <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Double
          </a>
          <nav aria-label="Navigation principale" className="hidden @lg:flex">
            <ul className="flex items-center gap-1">
              {primary.map((l, i) => (
                <li key={l}>
                  <a href="#" aria-current={i === 0 ? 'page' : undefined} className={`rounded-md px-3 py-2 text-sm ${i === 0 ? 'bg-primary/10 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{l}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Rechercher" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Search className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Secondary nav */}
        <div className="border-t border-border bg-background/60">
          <div className="flex items-center gap-1 overflow-x-auto px-4">
            {secondary.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setActive(s)}
                aria-current={active === s ? 'page' : undefined}
                className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-sm transition-colors ${
                  active === s ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </header>

      <ScrollArea className="min-h-0 flex-1">
        <div>{children}</div>
      </ScrollArea>
    </div>
  )
}