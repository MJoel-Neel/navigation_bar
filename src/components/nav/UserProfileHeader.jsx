import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, LogOut, Menu, Settings, User, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs']

export default function UserProfileHeader() {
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
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec profil utilisateur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Compte
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {links.map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative" ref={profileRef}>
            <button type="button" aria-label="Menu du profil" aria-expanded={profileOpen} onClick={() => setProfileOpen(o => !o)} className="inline-flex items-center gap-2 rounded-full border border-border bg-background p-1 pr-2.5 hover:bg-muted">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
              <span className="hidden text-sm font-medium sm:inline">Julien D.</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full z-40 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <div className="border-b border-border px-3 py-2">
                  <div className="text-sm font-semibold">Julien D.</div>
                  <div className="text-xs text-muted-foreground">julien@example.com</div>
                </div>
                <ul className="py-1">
                  <li><a href="#" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><User className="h-3.5 w-3.5" /> Profil</a></li>
                  <li><a href="#" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><Settings className="h-3.5 w-3.5" /> Paramètres</a></li>
                </ul>
                <div className="border-t border-border pt-1">
                  <a href="#" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"><LogOut className="h-3.5 w-3.5" /> Se déconnecter</a>
                </div>
              </div>
            )}
          </div>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {links.map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}