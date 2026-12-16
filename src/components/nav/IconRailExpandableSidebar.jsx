import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronRight, FolderKanban, Home, LayoutDashboard, Settings, Users } from 'lucide-react'

const items = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'dash', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'projects', label: 'Projets', icon: FolderKanban },
  { id: 'team', label: 'Équipe', icon: Users },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]

export default function IconRailExpandableSidebar({ children }) {
  const [active, setActive] = useState('home')
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Rail d’icônes" className="flex w-14 shrink-0 flex-col border-r border-border bg-card">
        <div className="flex h-14 items-center justify-center border-b border-border">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">R</span>
        </div>
        <ul className="space-y-1 p-2">
          {items.map(it => {
            const Icon = it.icon
            const isActive = active === it.id
            return (
              <li key={it.id}>
                <button
                  type="button"
                  title={it.label}
                  aria-label={it.label}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    setActive(it.id)
                    setExpanded(true)
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                    isActive ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {expanded && (
        <nav aria-label="Panneau étendu" className="hidden w-48 shrink-0 border-r border-border bg-card p-3 @md:block">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {items.find(i => i.id === active)?.label}
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Replier"
              className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <ChevronRight className="h-3.5 w-3.5 rotate-180" />
            </button>
          </div>
          <ul className="space-y-1">
            {['Vue d’ensemble', 'Détails', 'Réglages'].map(s => (
              <li key={s}>
                <a href="#" className="block rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <ScrollArea className="min-h-0 min-w-0 flex-1">
        <div>{children}</div>
      </ScrollArea>
    </div>
  )
}