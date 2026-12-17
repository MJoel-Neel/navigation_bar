import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Search, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SearchCentricHeaderSidebar({ children }) {
  const [q, setQ] = useState('')
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-52 shrink-0 flex-col border-r border-border bg-card @lg:flex">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>App
        </div>
        <ul className="space-y-1 p-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                    i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" /> {it.label}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="shrink-0 border-b border-border bg-card px-4 py-3">
          <div className="relative mx-auto max-w-3xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              type="search"
              placeholder="Rechercher partout..."
              aria-label="Rechercher"
              className="h-11 w-full rounded-lg border border-border bg-muted/50 pl-10 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
            />
          </div>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}