import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Check, ChevronDown, FolderKanban, Plus, Search } from 'lucide-react'

const workspaces = [
  {
    id: 'acme', name: 'Acme Inc.', initials: 'AC', tone: 'bg-primary text-primary-foreground',
    projects: [
      { id: 'web', name: 'Site vitrine', active: true },
      { id: 'app', name: 'App mobile' },
    ],
  },
  {
    id: 'globex', name: 'Globex', initials: 'GL', tone: 'bg-accent text-accent-foreground',
    projects: [
      { id: 'api', name: 'API v2' },
      { id: 'docs', name: 'Documentation' },
    ],
  },
  {
    id: 'perso', name: 'Personnel', initials: 'JP', tone: 'bg-muted text-foreground',
    projects: [{ id: 'navkit', name: 'NavKit' }],
  },
]

export default function MultiWorkspaceNavigation({ children }) {
  const [wsId, setWsId] = useState('acme')
  const [projectId, setProjectId] = useState('web')
  const [expanded, setExpanded] = useState('acme')
  const currentWs = workspaces.find(w => w.id === wsId)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-64 shrink-0 flex-col border-r border-border bg-card">
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Filtrer les workspaces..." className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-2 text-xs outline-none focus:border-primary" />
          </div>
        </div>
        <nav aria-label="Multi-workspaces" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {workspaces.map(w => {
              const isOpen = expanded === w.id
              return (
                <li key={w.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpanded(isOpen ? null : w.id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${wsId === w.id ? 'bg-primary/10 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${w.tone}`}>{w.initials}</span>
                    <span className="flex-1 truncate">{w.name}</span>
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <ul className="mt-0.5 space-y-0.5 pl-8">
                      {w.projects.map(p => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => { setWsId(w.id); setProjectId(p.id) }}
                            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs ${wsId === w.id && projectId === p.id ? 'bg-primary/15 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                          >
                            <FolderKanban className="h-3 w-3 shrink-0" />
                            <span className="truncate">{p.name}</span>
                            {wsId === w.id && projectId === p.id && <Check className="ml-auto h-3 w-3" />}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="border-t border-border p-2">
          <button type="button" className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
            <Plus className="h-3.5 w-3.5" /> Nouveau workspace
          </button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4 text-sm">
          <span className="font-medium">{currentWs.name}</span>
          <span className="text-xs text-muted-foreground">{currentWs.projects.find(p => p.id === projectId)?.name}</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}