import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, LayoutDashboard, Settings, Users } from 'lucide-react'

const rail = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { id: 'projects', label: 'Projets', icon: FolderKanban },
  { id: 'team', label: 'Équipe', icon: Users },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]

const sub = {
  dashboard: ['Vue d’ensemble', 'Rapports', 'Alertes'],
  projects: ['Tous les projets', 'Archivés', 'Modèles'],
  team: ['Membres', 'Rôles', 'Invitations'],
  settings: ['Général', 'Sécurité', 'Facturation'],
}

export default function DualSidebarTopbar({ children }) {
  const [active, setActive] = useState('dashboard')
  const current = rail.find(r => r.id === active)

  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Rail principal" className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-muted/40 py-3">
        {rail.map(r => {
          const Icon = r.icon
          return (
            <button
              key={r.id}
              type="button"
              title={r.label}
              aria-label={r.label}
              aria-current={active === r.id ? 'page' : undefined}
              onClick={() => setActive(r.id)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                active === r.id ? 'border border-primary/30 bg-primary/20 text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon className="h-4 w-4" />
            </button>
          )
        })}
      </nav>

      <nav aria-label="Sous-navigation" className="hidden w-48 shrink-0 flex-col border-r border-border bg-card p-3 @md:flex">
        <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{current?.label}</div>
        <ul className="space-y-1">
          {(sub[active] || []).map(s => (
            <li key={s}><a href="#" className="block rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s}</a></li>
          ))}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="min-w-0 text-sm font-semibold">{current?.label}</div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
        </header>

        <ScrollArea className="min-h-0 flex-1">
          <div>{children}</div>
        </ScrollArea>
      </div>
    </div>
  )
}