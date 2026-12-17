import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronRight, FolderKanban, Home, Settings, Users } from 'lucide-react'

const items = [
  { id: 'home', label: 'Accueil', icon: Home, children: ['Vue d’ensemble', 'Rapports'] },
  { id: 'projects', label: 'Projets', icon: FolderKanban, children: ['En cours', 'Archivés'] },
  { id: 'team', label: 'Équipe', icon: Users, children: ['Membres', 'Rôles'] },
  { id: 'settings', label: 'Paramètres', icon: Settings, children: ['Général', 'Sécurité'] },
]

export default function ExpandableNavigationPanel({ children }) {
  const [active, setActive] = useState('home')
  const current = items.find(i => i.id === active)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Rail" className="flex w-14 shrink-0 flex-col items-center border-r border-border bg-card py-3">
        {items.map(it => {
          const Icon = it.icon
          return (
            <button key={it.id} type="button" title={it.label} aria-label={it.label} onClick={() => setActive(it.id)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${active === it.id ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              <Icon className="h-4 w-4" />
            </button>
          )
        })}
      </nav>
      <aside className="hidden w-48 shrink-0 border-r border-border bg-muted/30 p-3 @md:block">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{current?.label}</span>
          <ChevronRight className="h-3 w-3 text-muted-foreground" />
        </div>
        <ul className="space-y-1">
          {(current?.children || []).map(s => (
            <li key={s}><a href="#" className="block rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s}</a></li>
          ))}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}