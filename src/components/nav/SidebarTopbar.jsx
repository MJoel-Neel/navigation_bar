import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, Search, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SidebarTopbar({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card @md:flex">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Studio
        </div>
        <ul className="space-y-1 p-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-4 w-4 shrink-0" /> {it.label}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="h-5 w-5 rounded bg-muted" aria-hidden="true" /> Tableau de bord
          </div>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Rechercher" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Search className="h-4 w-4" /></button>
            <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Bell className="h-4 w-4" /></button>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
          </div>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}