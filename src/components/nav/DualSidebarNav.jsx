import { useState } from 'react'
import { LayoutDashboard, FolderKanban, Users, Settings, PanelLeft } from 'lucide-react'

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

export default function DualSidebarNav() {
  const [active, setActive] = useState('dashboard')
  const [mobileSubOpen, setMobileSubOpen] = useState(false)
  const current = rail.find(r => r.id === active)

  return (
    <aside
      aria-label="Navigation double"
      className="relative flex h-full shrink-0 border-r border-border bg-card text-card-foreground shadow-sm"
    >
      <nav
        aria-label="Navigation principale"
        className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-muted/40 py-3"
      >
        {rail.map(r => {
          const Icon = r.icon
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                setActive(r.id)
                setMobileSubOpen(true)
              }}
              aria-label={r.label}
              aria-current={active === r.id ? 'page' : undefined}
              title={r.label}
              className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                active === r.id
                  ? 'border border-primary/30 bg-primary/20 text-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon className="h-4 w-4" />
            </button>
          )
        })}
      </nav>

      <nav
        aria-label="Sous-navigation"
        className="hidden w-48 shrink-0 p-3 @md:block"
      >
        <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          {current?.label}
        </div>
        <ul className="space-y-1">
          {(sub[active] || []).map(s => (
            <li key={s}>
              <a
                href="#"
                className="block rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {s}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {mobileSubOpen && (
        <div className="absolute inset-y-0 left-14 z-30 w-48 border-r border-border bg-popover p-3 text-popover-foreground shadow-xl @md:hidden">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-xs font-semibold">{current?.label}</span>
            <button
              type="button"
              onClick={() => setMobileSubOpen(false)}
              className="rounded px-1.5 py-0.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Fermer
            </button>
          </div>
          <ul className="space-y-1">
            {(sub[active] || []).map(s => (
              <li key={s}>
                <a
                  href="#"
                  onClick={() => setMobileSubOpen(false)}
                  className="block rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Petit bouton pour rouvrir le sous-menu en mobile */}
      <button
        type="button"
        onClick={() => setMobileSubOpen(true)}
        className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-1 text-[10px] text-muted-foreground shadow-sm @md:hidden"
      >
        <PanelLeft className="h-3 w-3" /> Sous-menu
      </button>
    </aside>
  )
}