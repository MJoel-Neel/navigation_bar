import { useEffect, useId, useRef, useState } from 'react'
import { Building2, Check, ChevronDown, Menu, Plus, X } from 'lucide-react'

const accounts = [
  { id: 'perso', name: 'Compte personnel', email: 'julien@perso.dev', tone: 'bg-primary text-primary-foreground', initials: 'JP' },
  { id: 'pro', name: 'Studio Allohan', email: 'julien@allohan.studio', tone: 'bg-accent text-accent-foreground', initials: 'SA' },
  { id: 'as', name: 'NavKit SARL', email: 'contact@navkit.dev', tone: 'bg-muted text-foreground', initials: 'NK' },
]

export default function AccountSwitcherHeader() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(accounts[0])
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const menuId = useId()
  const dropRef = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setDropdownOpen(false) } }
    function onClick(e) { if (dropRef.current && !dropRef.current.contains(e.target)) setDropdownOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec sélecteur de compte">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="relative" ref={dropRef}>
          <button type="button" aria-haspopup="listbox" aria-expanded={dropdownOpen} aria-label={`Compte actif : ${current.name}. Ouvrir le sélecteur.`} onClick={() => setDropdownOpen(o => !o)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-2 py-1.5 hover:bg-muted">
            <span className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold ${current.tone}`}>{current.initials}</span>
            <span className="hidden min-w-0 text-left @md:block">
              <span className="block truncate text-sm font-semibold leading-tight">{current.name}</span>
              <span className="block truncate text-[11px] text-muted-foreground">{current.email}</span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          </button>

          {dropdownOpen && (
            <ul role="listbox" className="absolute left-0 top-full z-40 mt-1 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              <li className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Changer de compte</li>
              {accounts.map(a => (
                <li key={a.id}>
                  <button type="button" role="option" aria-selected={current.id === a.id} onClick={() => { setCurrent(a); setDropdownOpen(false) }} className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left ${current.id === a.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${a.tone}`}>{a.initials}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{a.name}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{a.email}</span>
                    </span>
                    {current.id === a.id && <Check className="h-4 w-4 shrink-0 text-primary" />}
                  </button>
                </li>
              ))}
              <li className="mt-1 border-t border-border pt-1">
                <button type="button" className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                  <Plus className="h-4 w-4" /> Ajouter un compte
                </button>
              </li>
            </ul>
          )}
        </div>

        <nav aria-label="Navigation principale" className="hidden @xl:flex">
          <ul className="flex items-center gap-1">
            {['Tableau de bord', 'Projets', 'Facturation', 'Équipe'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @xl:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @xl:hidden">
          <ul className="space-y-1">
            {['Tableau de bord', 'Projets', 'Facturation', 'Équipe'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}