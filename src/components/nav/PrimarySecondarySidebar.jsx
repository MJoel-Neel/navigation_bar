import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Settings, Users } from 'lucide-react'

const primary = [
  { id: 'home', label: 'Accueil', icon: Home },
  { id: 'projects', label: 'Projets', icon: FolderKanban },
  { id: 'team', label: 'Équipe', icon: Users },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]
const secondary = {
  home: ['Vue d’ensemble', 'Actualités', 'Raccourcis'],
  projects: ['En cours', 'Archivés', 'Modèles', 'Partagés'],
  team: ['Membres', 'Rôles', 'Invitations', 'Départements'],
  settings: ['Général', 'Sécurité', 'Facturation', 'Intégrations'],
}

export default function PrimarySecondarySidebar({ children }) {
  const [active, setActive] = useState('home')
  const current = primary.find(p => p.id === active)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-40 shrink-0 flex-col border-r border-border bg-card @lg:w-56">
        <div className="flex h-14 items-center gap-2 border-b border-border px-3 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Primary
        </div>
        <ul className="space-y-1 p-2">
          {primary.map(p => {
            const Icon = p.icon
            const isActive = p.id === active
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => setActive(p.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm ${
                    isActive ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{p.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <aside className="hidden w-44 shrink-0 border-r border-border bg-muted/30 p-3 @md:block">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{current?.label}</div>
        <ul className="space-y-1">
          {(secondary[active] || []).map(s => (
            <li key={s}><a href="#" className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s}</a></li>
          ))}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}