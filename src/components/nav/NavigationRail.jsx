import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function NavigationRail({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Rail de navigation" className="flex w-16 shrink-0 flex-col items-center border-r border-border bg-card py-3">
        <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">R</span>
        <ul className="flex flex-col items-center gap-1">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" title={it.label} aria-label={it.label} aria-current={i === 0 ? 'page' : undefined}
                  className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${i === 0 ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-5 w-5" />
                </button>
              </li>
            )
          })}
        </ul>
        <button type="button" title="Notifications" aria-label="Notifications" className="mt-auto flex h-11 w-11 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground">
          <Bell className="h-5 w-5" />
        </button>
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}