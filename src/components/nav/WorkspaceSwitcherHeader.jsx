import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Menu, Plus, X } from 'lucide-react'

const workspaces = [
  { id: 'acme', name: 'Acme', initials: 'AC', tone: 'bg-primary text-primary-foreground' },
  { id: 'globex', name: 'Globex', initials: 'GL', tone: 'bg-accent text-accent-foreground' },
  { id: 'initech', name: 'Initech', initials: 'IN', tone: 'bg-muted text-foreground' },
]

export default function WorkspaceSwitcherHeader() {
  const [ws, setWs] = useState('acme')
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(false), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const current = workspaces.find(w => w.id === ws)
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header sélecteur de workspace">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <div className="relative" ref={ref}>
          <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-2 py-1.5 hover:bg-muted">
            <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold ${current.tone}`}>{current.initials}</span>
            <span className="hidden text-sm font-medium @md:inline">{current.name}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {open && (
            <ul role="listbox" className="absolute left-0 top-full z-40 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              {workspaces.map(w => (
                <li key={w.id}>
                  <button type="button" role="option" aria-selected={ws === w.id} onClick={() => { setWs(w.id); setOpen(false) }}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-sm ${ws === w.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                    <span className={`flex h-7 w-7 items-center justify-center rounded-md text-[10px] font-bold ${w.tone}`}>{w.initials}</span>
                    <span className="flex-1">{w.name}</span>
                    {ws === w.id && <Check className="h-3.5 w-3.5 text-primary" />}
                  </button>
                </li>
              ))}
              <li className="mt-1 border-t border-border pt-1">
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted"><Plus className="h-3.5 w-3.5" /> Nouveau workspace</button>
              </li>
            </ul>
          )}
        </div>
        <nav aria-label="Navigation principale" className="ml-auto hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {['Vue d’ensemble', 'Projets', 'Membres', 'Paramètres'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {['Vue d’ensemble', 'Projets', 'Membres', 'Paramètres'].map(l => (
              <li key={l}><a href="#" onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm hover:bg-muted">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}