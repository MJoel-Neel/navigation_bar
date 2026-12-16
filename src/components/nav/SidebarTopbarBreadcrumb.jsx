import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronRight, FolderKanban, Home, LayoutDashboard, Settings, Users } from 'lucide-react'

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SidebarTopbarBreadcrumb({ children }) {
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-muted/40 py-3 @lg:w-56 @lg:items-stretch @lg:px-2">
        <span className="mb-2 flex h-9 items-center justify-center gap-2 px-2 text-sm font-semibold @lg:justify-start">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">S</span>
          <span className="hidden @lg:inline">Studio</span>
        </span>
        <ul className="w-full space-y-1">
          {navItems.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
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
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Studio</a></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-muted-foreground" /></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Projets</a></li>
              <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-muted-foreground" /></li>
              <li><span aria-current="page" className="truncate font-medium text-foreground">NavKit</span></li>
            </ol>
          </nav>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
        </header>

        <ScrollArea className="min-h-0 flex-1">
          <div>{children}</div>
        </ScrollArea>
      </div>
    </div>
  )
}