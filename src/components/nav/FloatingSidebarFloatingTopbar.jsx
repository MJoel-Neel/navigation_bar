import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, PanelLeftClose, PanelLeftOpen, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function FloatingSidebarFloatingTopbar({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="flex h-full w-full gap-3 overflow-hidden bg-muted/40 p-3 text-foreground">
      <aside className={`flex shrink-0 flex-col rounded-2xl border border-border bg-card shadow-lg ${collapsed ? 'w-14' : 'w-14 @lg:w-52'}`}>
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {!collapsed && <span className="hidden text-sm font-semibold @lg:inline">Floating</span>}
          <button
            type="button"
            aria-label={collapsed ? 'Déplier' : 'Replier'}
            onClick={() => setCollapsed(c => !c)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4"/> : <PanelLeftClose className="h-4 w-4"/>}
          </button>
        </div>
        <ul className="space-y-1 p-2">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
                  title={it.label}
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm ${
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
      </aside>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 shadow-lg">
          <span className="text-sm font-semibold">Floating Topbar</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-background">
          <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
        </div>
      </div>
    </div>
  )
}