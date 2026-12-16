import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Menu, Search, X } from 'lucide-react'

export default function SearchProfileHeader() {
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
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec recherche et profil">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Flow
        </a>

        <form role="search" onSubmit={e => e.preventDefault()} className="hidden min-w-0 flex-1 @md:block">
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" aria-label="Rechercher" placeholder="Rechercher un fichier, un projet..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary" />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative" ref={profileRef}>
            <button type="button" aria-label="Menu du profil" aria-expanded={profileOpen} onClick={() => setProfileOpen(o => !o)} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background p-1 pr-2 hover:bg-muted">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full z-40 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <div className="border-b border-border px-3 py-2">
                  <div className="text-sm font-semibold">Julien D.</div>
                  <div className="text-xs text-muted-foreground">julien@example.com</div>
                </div>
                <ul className="py-1">
                  {['Profil', 'Paramètres', 'Se déconnecter'].map(l => (
                    <li key={l}><a href="#" onClick={() => setProfileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @md:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @md:hidden">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
          </div>
          <ul className="space-y-1">
            {['Fichiers', 'Projets', 'Équipe', 'Activité'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}