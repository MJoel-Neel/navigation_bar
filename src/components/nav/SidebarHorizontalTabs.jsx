import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Home, LayoutDashboard, Settings, Users } from 'lucide-react'

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: LayoutDashboard },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]
const tabs = ['Vue d’ensemble', 'Activité', 'Fichiers', 'Paramètres']

export default function SidebarHorizontalTabs({ children }) {
  const [active, setActive] = useState(tabs[0])

  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-14 shrink-0 flex-col border-r border-border bg-card @lg:w-52">
        <div className="flex h-14 items-center gap-2 border-b border-border px-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">S</span>
          <span className="hidden text-sm font-semibold @lg:inline">Studio</span>
        </div>
        <ul className="space-y-1 p-2">
          {navItems.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm ${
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
        <div className="border-b border-border bg-card">
          <div className="flex items-center gap-1 overflow-x-auto px-4">
            {tabs.map(t => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors ${
                  active === t ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <ScrollArea className="min-h-0 flex-1">
          <div>{children}</div>
        </ScrollArea>
      </div>
    </div>
  )
}