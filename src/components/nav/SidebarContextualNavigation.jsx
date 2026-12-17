import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Settings, Users } from 'lucide-react'

const items = [
  { id: 'home', label: 'Accueil', icon: Home, contextual: [{ label: 'Vue d’ensemble' }, { label: 'Rapports récents' }] },
  { id: 'projects', label: 'Projets', icon: FolderKanban, contextual: [{ label: 'Tous', href: '#' }, { label: 'Favoris', href: '#' }, { label: 'Archivés', href: '#' }] },
  { id: 'team', label: 'Équipe', icon: Users, contextual: [{ label: 'Membres' }, { label: 'Rôles' }, { label: 'Invitations' }] },
  { id: 'settings', label: 'Paramètres', icon: Settings, contextual: [{ label: 'Général' }, { label: 'Sécurité' }] },
]

export default function SidebarContextualNavigation({ children }) {
  const [active, setActive] = useState('home')
  const current = items.find(i => i.id === active)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-14 shrink-0 flex-col items-center border-r border-border bg-card py-3 @lg:w-52 @lg:items-stretch @lg:px-2">
        <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground @lg:w-full @lg:text-left">S</span>
        <ul className="w-full space-y-1">
          {items.map(it => {
            const Icon = it.icon
            const isActive = it.id === active
            return (
              <li key={it.id}>
                <button
                  type="button"
                  title={it.label}
                  aria-label={it.label}
                  onClick={() => setActive(it.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm @lg:justify-start ${
                    isActive ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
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
      <aside className="hidden w-48 shrink-0 border-r border-border bg-muted/30 p-3 @lg:block">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{current?.label}</div>
        <ul className="space-y-1">
          {(current?.contextual || []).map(c => (
            <li key={c.label}><a href={c.href || '#'} className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{c.label}</a></li>
          ))}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}