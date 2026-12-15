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
    <div className="@container relative flex min-h-[360px] w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
      <aside
        aria-label="Barre latérale"
        className={`flex shrink-0 flex-col border-r border-border bg-muted/40 transition-all duration-200 ${
          collapsed ? 'w-14' : 'w-14 @md:w-56'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-3">
          {!collapsed && <span className="hidden @md:inline text-sm font-semibold">Workspace</span>}
          <button
            type="button"
            onClick={() => setCollapsed(c => !c)}
            aria-label={collapsed ? 'Déplier la barre latérale' : 'Replier la barre latérale'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
        <nav aria-label="Navigation latérale" className="p-2">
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
                        ? 'bg-primary/15 text-foreground font-medium border border-primary/30'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="hidden @md:inline truncate">{it.label}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      <main className="flex-1 min-w-0 p-4">
        <h3 className="text-base font-semibold text-card-foreground">{active}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Zone de contenu principale. La barre latérale se replie et s’adapte au conteneur.
        </p>
      </main>
    </div>
  )
}