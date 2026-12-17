import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Check, ChevronDown, FolderKanban, Home, Settings, Users } from 'lucide-react'

const workspaces = [
  { id: 'acme', name: 'Acme Inc.', initials: 'AC', tone: 'bg-primary text-primary-foreground' },
  { id: 'globex', name: 'Globex', initials: 'GL', tone: 'bg-accent text-accent-foreground' },
]

export default function SidebarWorkspaceSwitcher({ children }) {
  const [ws, setWs] = useState('acme')
  const [open, setOpen] = useState(false)
  const current = workspaces.find(w => w.id === ws)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-card">
        <div className="relative border-b border-border p-2">
          <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted">
            <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold ${current.tone}`}>{current.initials}</span>
            <span className="min-w-0 flex-1 truncate text-left text-sm font-semibold">{current.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {open && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
              <ul className="absolute left-2 right-2 top-full z-40 mt-1 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                {workspaces.map(w => (
                  <li key={w.id}>
                    <button type="button" onClick={() => { setWs(w.id); setOpen(false) }}
                      className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm ${ws === w.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                      <span className={`flex h-6 w-6 items-center justify-center rounded text-[10px] font-bold ${w.tone}`}>{w.initials}</span>
                      <span className="flex-1 truncate">{w.name}</span>
                      {ws === w.id && <Check className="h-3.5 w-3.5 text-primary" />}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <nav aria-label="Navigation principale" className="min-h-0 flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {[
              { label: 'Accueil', icon: Home },
              { label: 'Projets', icon: FolderKanban },
              { label: 'Équipe', icon: Users },
              { label: 'Paramètres', icon: Settings },
            ].map((it, i) => {
              const Icon = it.icon
              return (
                <li key={it.label}>
                  <button type="button" aria-current={i === 0 ? 'page' : undefined}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    <Icon className="h-4 w-4" /> {it.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}