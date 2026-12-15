import { useEffect, useId, useState } from 'react'
import { Globe, HelpCircle, LogIn, Menu, X } from 'lucide-react'

export default function UtilityHeader() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="@container relative z-20 w-full bg-muted/50 text-muted-foreground" aria-label="Barre utilitaire">
      <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-3 px-4 text-xs">
        <div className="flex items-center gap-4">
          <span className="hidden @md:inline">Centre d’aide · Documentation · Statut</span>
          <span className="inline @md:hidden">Aide</span>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" className="hidden items-center gap-1 hover:text-foreground @md:inline-flex" aria-label="Changer de langue">
            <Globe className="h-3 w-3" /> FR
          </button>
          <a href="#" className="hidden items-center gap-1 hover:text-foreground @md:inline-flex">
            <HelpCircle className="h-3 w-3" /> Support
          </a>
          <a href="#" className="inline-flex items-center gap-1 hover:text-foreground">
            <LogIn className="h-3 w-3" /> Connexion
          </a>
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(o => !o)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground @md:hidden"
          >
            {open ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @md:hidden">
          <ul className="space-y-1 text-sm">
            {['Aide', 'Documentation', 'Statut'].map(l => (
              <li key={l}>
                <a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a>
              </li>
            ))}
            <li className="border-t border-border pt-1">
              <button type="button" onClick={() => setOpen(false)} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-muted-foreground hover:bg-muted hover:text-foreground">
                <Globe className="h-3.5 w-3.5" /> FR
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}