import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Menu, Search, SlidersHorizontal, X } from 'lucide-react'

const filters = ['Tous', 'Actifs', 'Archivés', 'Brouillons']

export default function SearchFilterNavbar() {
  const [open, setOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [active, setActive] = useState('Tous')
  const [q, setQ] = useState('')
  const menuId = useId()
  const filterRef = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setFilterOpen(false) } }
    function onClick(e) { if (filterRef.current && !filterRef.current.contains(e.target)) setFilterOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation avec recherche et filtres">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <SlidersHorizontal className="h-4 w-4 text-primary" /> Findr
        </a>

        <form role="search" onSubmit={e => e.preventDefault()} className="hidden min-w-0 flex-1 @md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} type="search" aria-label="Rechercher" placeholder="Rechercher..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary" />
          </div>
        </form>

        <div className="relative shrink-0" ref={filterRef}>
          <button type="button" aria-expanded={filterOpen} aria-haspopup="listbox" onClick={() => setFilterOpen(o => !o)} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-sm text-foreground hover:bg-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{active}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          {filterOpen && (
            <ul role="listbox" className="absolute right-0 top-full z-40 mt-1 w-40 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl">
              {filters.map(f => (
                <li key={f}>
                  <button type="button" role="option" aria-selected={active === f} onClick={() => { setActive(f); setFilterOpen(false) }} className={`block w-full rounded-md px-3 py-1.5 text-left text-sm ${active === f ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{f}</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
          </div>
          <ul className="space-y-1">
            {filters.map(f => (
              <li key={f}>
                <button type="button" onClick={() => { setActive(f); setOpen(false) }} className={`block w-full rounded-md px-3 py-2 text-left text-sm ${active === f ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>{f}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}