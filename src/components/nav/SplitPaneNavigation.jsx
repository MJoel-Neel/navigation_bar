import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Users } from 'lucide-react'

const panels = [
  { id: 'home', label: 'Accueil', icon: Home, items: ['Vue d’ensemble', 'Actualités'] },
  { id: 'projects', label: 'Projets', icon: FolderKanban, items: ['En cours', 'Archivés', 'Modèles'] },
  { id: 'team', label: 'Équipe', icon: Users, items: ['Membres', 'Rôles', 'Invitations'] },
]

export default function SplitPaneNavigation({ children }) {
  const [active, setActive] = useState('home')
  const current = panels.find(p => p.id === active)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Panneau primaire" className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-border bg-muted/40 py-3">
        {panels.map(p => {
          const Icon = p.icon
          return (
            <button key={p.id} type="button" title={p.label} aria-label={p.label} aria-current={active === p.id ? 'page' : undefined} onClick={() => setActive(p.id)}
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${active === p.id ? 'bg-primary/20 text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              <Icon className="h-4 w-4" />
            </button>
          )
        })}
      </nav>
      <nav aria-label="Panneau secondaire" className="hidden w-44 shrink-0 border-r border-border bg-card p-3 @md:block">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{current?.label}</div>
        <ul className="space-y-1">
          {(current?.items || []).map(s => (
            <li key={s}><a href="#" className="block rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{s}</a></li>
          ))}
        </ul>
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center border-b border-border bg-card px-4 text-sm font-medium">{current?.label}</header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}