import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Menu, Search, X } from 'lucide-react'

export default function FloatingNavbarSearchProfile() {
  const [open, setOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const menuId = useId()
  const profileRef = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setProfileOpen(false) } }
    function onClick(e) { if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <nav className="@container relative z-20 w-full px-3 pt-3" aria-label="Navigation flottante avec recherche et profil">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-border bg-card px-2 py-2 text-card-foreground shadow-lg">
        <a href="#" className="flex shrink-0 items-center gap-2 px-2 font-semibold">
          <span className="h-6 w-6 rounded-full bg-primary" aria-hidden="true" />
          <span className="hidden sm:inline">Float</span>
        </a>

        <form role="search" onSubmit={e => e.preventDefault()} className="relative hidden min-w-0 flex-1 @md:block">
          <label htmlFor="fsp-search" className="sr-only">Rechercher</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input id="fsp-search" type="search" placeholder="Rechercher..." className="h-9 w-full rounded-full border border-border bg-muted/50 pl-8 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary" />
        </form>

        <div className="flex items-center gap-1.5">
          <div className="relative" ref={profileRef}>
            <button type="button" aria-label="Profil" aria-expanded={profileOpen} onClick={() => setProfileOpen(o => !o)} className="inline-flex items-center gap-1 rounded-full border border-border bg-background p-1 pr-2 hover:bg-muted">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full z-40 mt-1 w-52 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <ul className="py-1">
                  {['Profil', 'Paramètres', 'Se déconnecter'].map(l => (
                    <li key={l}><a href="#" onClick={() => setProfileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:bg-muted @md:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-3 top-full z-40 mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-xl @md:hidden">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher..." className="h-9 w-full rounded-full border border-border bg-muted/50 pl-8 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
          </div>
          <ul className="space-y-1">
            {['Accueil', 'Produits', 'Tarifs', 'Support'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}