import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, LayoutDashboard, PanelLeftClose, PanelLeftOpen, Settings, Users } from 'lucide-react'

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function CollapsibleSidebarTopbar({ children }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside
        className={`flex shrink-0 flex-col border-r border-border bg-card transition-all duration-200 ${
          collapsed ? 'w-14' : 'w-14 @lg:w-56'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {!collapsed && <span className="hidden text-sm font-semibold @lg:inline">Workspace</span>}
          <button
            type="button"
            onClick={() => setCollapsed(c => !c)}
            aria-label={collapsed ? 'Déplier' : 'Replier'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {navItems.map((it, i) => {
              const Icon = it.icon
              return (
                <li key={it.label}>
                  <button
                    type="button"
                    title={it.label}
                    aria-current={i === 0 ? 'page' : undefined}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                      i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="hidden truncate @lg:inline">{it.label}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="min-w-0">
            <div className="text-sm font-semibold">Tableau de bord</div>
            <div className="text-[11px] text-muted-foreground">Vue d’ensemble</div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="h-4 w-4" />
            </button>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
          </div>
        </header>

        <ScrollArea className="min-h-0 flex-1">
          <div>{children}</div>
        </ScrollArea>
      </div>
    </div>
  )
}