import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, ChevronRight, Download, Edit3, FolderKanban, Home, MoreHorizontal, Settings, Share2, Users } from 'lucide-react'

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SidebarBreadcrumbContextualActions({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-14 shrink-0 flex-col border-r border-border bg-card @lg:w-56">
        <div className="flex h-14 items-center gap-2 border-b border-border px-3">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>
          <span className="hidden text-sm font-semibold @lg:inline">App</span>
        </div>
        <ul className="space-y-1 p-2">
          {navItems.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
                  title={it.label}
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm @lg:justify-start ${
                    i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden truncate @lg:inline">{it.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-card px-4">
          <nav aria-label="Fil d’Ariane" className="min-w-0 flex-1">
            <ol className="flex items-center gap-1 overflow-hidden text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Projets</a></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-muted-foreground"/></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">NavKit</a></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-muted-foreground"/></li>
              <li><span aria-current="page" className="truncate font-medium text-foreground">Composants</span></li>
            </ol>
          </nav>
          <div className="flex shrink-0 items-center gap-0.5">
            <button type="button" aria-label="Éditer" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Edit3 className="h-4 w-4"/></button>
            <button type="button" aria-label="Partager" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Share2 className="h-4 w-4"/></button>
            <button type="button" aria-label="Exporter" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @md:inline-flex"><Download className="h-4 w-4"/></button>
            <button type="button" aria-label="Notifications" className="hidden h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @lg:inline-flex"><Bell className="h-4 w-4"/></button>
            <button type="button" aria-label="Plus" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><MoreHorizontal className="h-4 w-4"/></button>
          </div>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}