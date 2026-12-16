import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function RightSidebar({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4">
          <span className="text-sm font-semibold">Application</span>
          <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
            <Bell className="h-4 w-4" />
          </button>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
      <aside className="hidden w-56 shrink-0 flex-col border-l border-border bg-card p-3 @lg:flex">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Navigation</div>
        <ul className="space-y-1">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-4 w-4" /> {it.label}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
    </div>
  )
}