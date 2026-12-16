import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FolderKanban, Home, Menu, Settings, Users, X } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function OffCanvasNavbar({ children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-4">
          <button type="button" aria-label={open ? 'Fermer' : 'Ouvrir'} aria-expanded={open} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <span className="text-sm font-semibold">OffCanvas</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
      {open && (
        <>
          <div className="absolute inset-0 z-30 bg-background/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-hidden="true" />
          <aside className="absolute inset-y-0 left-0 z-40 w-64 border-r border-border bg-card p-3 shadow-2xl">
            <ul className="space-y-1">
              {items.map((it, i) => {
                const Icon = it.icon
                return (
                  <li key={it.label}>
                    <button type="button" aria-current={i === 0 ? 'page' : undefined} onClick={() => setOpen(false)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                      <Icon className="h-4 w-4" /> {it.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </aside>
        </>
      )}
    </div>
  )
}