import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Command, FileText, FolderKanban, Home, Search, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Documents', icon: FileText },
  { label: 'Paramètres', icon: Settings },
]

export default function CommandPaletteSidebar({ children }) {
  const [q, setQ] = useState('')
  const filtered = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-card">
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} type="search" placeholder="Rechercher..." aria-label="Rechercher"
              className="h-9 w-full rounded-lg border border-border bg-muted/50 pl-8 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary" />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
            <span>{filtered.length} résultat{filtered.length > 1 ? 's' : ''}</span>
            <kbd className="inline-flex items-center gap-0.5 rounded border border-border bg-muted px-1 py-0.5 font-mono"><Command className="h-2 w-2" /> K</kbd>
          </div>
        </div>
        <nav aria-label="Résultats" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-0.5">
            {filtered.map((it, i) => {
              const Icon = it.icon
              return (
                <li key={it.label}>
                  <button type="button" aria-current={i === 0 ? 'page' : undefined}
                    className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    <Icon className="h-4 w-4 shrink-0" /> {it.label}
                  </button>
                </li>
              )
            })}
            {filtered.length === 0 && <li className="px-2.5 py-2 text-sm text-muted-foreground">Aucun résultat</li>}
          </ul>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}