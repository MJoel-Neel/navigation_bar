import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, CheckCircle2, Clock, FileText, FolderKanban, Home, Settings, Star, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Fichiers', icon: FileText },
  { label: 'Paramètres', icon: Settings },
]

export default function NavigationWithUserWorkspace({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-card @lg:flex">
        <div className="border-b border-border p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">JD</span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">Julien D.</div>
              <div className="truncate text-[11px] text-muted-foreground">julien@example.com</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
            <div className="rounded-lg bg-muted/40 p-2">
              <div className="text-[10px] text-muted-foreground">Projets</div>
              <div className="text-sm font-bold">12</div>
            </div>
            <div className="rounded-lg bg-muted/40 p-2">
              <div className="text-[10px] text-muted-foreground">Tâches</div>
              <div className="text-sm font-bold">34</div>
            </div>
            <div className="rounded-lg bg-muted/40 p-2">
              <div className="text-[10px] text-muted-foreground">Équipe</div>
              <div className="text-sm font-bold">8</div>
            </div>
          </div>
        </div>
        <nav aria-label="Navigation principale" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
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
          <div className="mt-4 border-t border-border pt-3">
            <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Activité</div>
            <ul className="space-y-1.5 px-2 text-xs">
              <li className="flex items-center gap-2 text-muted-foreground"><CheckCircle2 className="h-3 w-3 text-emerald-500" /><span>Projet livré</span></li>
              <li className="flex items-center gap-2 text-muted-foreground"><Clock className="h-3 w-3 text-amber-500" /><span>2 tâches en retard</span></li>
              <li className="flex items-center gap-2 text-muted-foreground"><Star className="h-3 w-3 text-primary" /><span>1 nouveau favori</span></li>
              <li className="flex items-center gap-2 text-muted-foreground"><Bell className="h-3 w-3" /><span>3 notifications</span></li>
            </ul>
          </div>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}