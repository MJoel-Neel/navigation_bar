import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Bell, FolderKanban, Home, Search, Settings, Users } from 'lucide-react'

const workspaces = [
  { id: 'acme', name: 'Acme', initials: 'AC', tone: 'bg-primary text-primary-foreground' },
  { id: 'globex', name: 'Globex', initials: 'GL', tone: 'bg-accent text-accent-foreground' },
  { id: 'initech', name: 'Initech', initials: 'IN', tone: 'bg-muted text-foreground' },
]

export default function WorkspaceCentricNavigation({ children }) {
  const [ws, setWs] = useState('acme')
  const current = workspaces.find(w => w.id === ws)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <nav aria-label="Navigation workspace" className="flex w-16 shrink-0 flex-col items-center gap-2 border-r border-border bg-card py-3">
        {workspaces.map(w => (
          <button key={w.id} type="button" title={w.name} aria-label={`Workspace ${w.name}`} onClick={() => setWs(w.id)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-[11px] font-bold transition-all ${ws === w.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-card ' + w.tone : w.tone + ' opacity-60 hover:opacity-100'}`}>
            {w.initials}
          </button>
        ))}
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">{current.name}</span>
            <span className="text-xs text-muted-foreground">· Espace de travail</span>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Rechercher" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Search className="h-4 w-4" /></button>
            <button type="button" aria-label="Notifications" className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Bell className="h-4 w-4" /></button>
          </div>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}