import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Menu, Plus, X } from 'lucide-react'

const orgs = [
  { id: 'acme', name: 'Acme Corp', plan: 'Enterprise', initials: 'AC', tone: 'bg-primary text-primary-foreground' },
  { id: 'globex', name: 'Globex Inc', plan: 'Pro', initials: 'GL', tone: 'bg-accent text-accent-foreground' },
  { id: 'initech', name: 'Initech', plan: 'Free', initials: 'IN', tone: 'bg-muted text-foreground' },
]

export default function OrganizationSwitcherHeader() {
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [org, setOrg] = useState('acme')
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(false), setDropdownOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setDropdownOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const current = orgs.find(o => o.id === org)
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête organisation">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <div className="relative" ref={ref}>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen(o => !o)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-2 py-1.5 hover:bg-muted"
          >
            <span className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold ${current.tone}`}>{current.initials}</span>
            <span className="hidden min-w-0 text-left @md:block">
              <span className="block truncate text-sm font-semibold leading-tight">{current.name}</span>
              <span className="block truncate text-[11px] text-muted-foreground">Plan {current.plan}</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </button>
          {dropdownOpen && (
            <ul role="listbox" className="absolute left-0 top-full z-40 mt-1 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              <li className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Changer d’organisation</li>
              {orgs.map(o => (
                <li key={o.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={org === o.id}
                    onClick={() => { setOrg(o.id); setDropdownOpen(false) }}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left ${org === o.id ? 'bg-primary/10' : 'hover:bg-muted'}`}
                  >
                    <span className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold ${o.tone}`}>{o.initials}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{o.name}</span>
                      <span className="block text-[11px] text-muted-foreground">Plan {o.plan}</span>
                    </span>
                    {org === o.id && <Check className="h-4 w-4 text-primary" />}
                  </button>
                </li>
              ))}
              <li className="mt-1 border-t border-border pt-1">
                <button type="button" className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Plus className="h-4 w-4" /> Créer une organisation
                </button>
              </li>
            </ul>
          )}
        </div>
        <nav aria-label="Navigation principale" className="ml-auto hidden @xl:flex">
          <ul className="flex items-center gap-1">
            {['Vue d’ensemble', 'Membres', 'Facturation', 'Paramètres'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          aria-label={open ? 'Fermer' : 'Ouvrir'}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden"
        >
          {open ? <X className="h-4 w-4"/> : <Menu className="h-4 w-4"/>}
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {['Vue d’ensemble', 'Membres', 'Facturation', 'Paramètres'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}