import { useState } from 'react'
import { PanelLeftClose, PanelLeftOpen, LayoutDashboard, FolderKanban, Users, Settings } from 'lucide-react'

const items = [
  { label: 'Tableau de bord', icon: LayoutDashboard },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SidebarNav() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('Tableau de bord')

  return (
    <aside
      aria-label="Barre latérale"
      className={`flex h-full shrink-0 flex-col border-r border-border bg-card text-card-foreground shadow-sm transition-all duration-200 ${
        collapsed ? 'w-14' : 'w-56 max-w-[55%] @md:max-w-none'
      }`}
    >
      <div className="flex h-14 items-center justify-between border-b border-border px-3">
        {!collapsed && (
          <span className="truncate text-sm font-semibold">Workspace</span>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(c => !c)}
          aria-label={collapsed ? 'Déplier la barre latérale' : 'Replier la barre latérale'}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <nav aria-label="Navigation latérale" className="min-h-0 flex-1 overflow-y-auto p-2">
        <ul className="space-y-1">
          {items.map(it => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
                  onClick={() => setActive(it.label)}
                  title={it.label}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active === it.label
                      ? 'border border-primary/30 bg-primary/15 font-medium text-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="truncate">{it.label}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}