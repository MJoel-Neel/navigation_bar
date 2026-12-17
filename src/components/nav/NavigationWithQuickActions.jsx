import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Menu, Plus, Share2, Sparkles, Upload, X, Zap } from 'lucide-react'

const actions = [
  { label: 'Nouveau projet', icon: Plus, shortcut: '⌘ N' },
  { label: 'Importer un fichier', icon: Upload, shortcut: '⌘ I' },
  { label: 'Exporter en ZIP', icon: Download, shortcut: '⌘ E' },
  { label: 'Partager le lien', icon: Share2, shortcut: '⌘ S' },
]

export default function NavigationWithQuickActions() {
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
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation avec actions rapides">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> QuickActions
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {['Accueil', 'Projets', 'Équipe'].map(l => (
            <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <div className="relative" ref={ref}>
            <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              <Zap className="h-3.5 w-3.5" /> Actions rapides
            </button>
            {open && (
              <ul className="absolute right-0 top-full z-40 mt-1 w-64 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <li className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Actions</li>
                {actions.map(a => {
                  const Icon = a.icon
                  return (
                    <li key={a.label}>
                      <button type="button" onClick={() => setOpen(false)}
                        className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
                        <span className="flex items-center gap-2"><Icon className="h-3.5 w-3.5" />{a.label}</span>
                        <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">{a.shortcut}</kbd>
                      </button>
                    </li>
                  )
                })}
                <li className="mt-1 border-t border-border pt-1">
                  <button type="button" onClick={() => setOpen(false)}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary hover:bg-muted">
                    <Sparkles className="h-3.5 w-3.5" /> Voir toutes les actions <ArrowRight className="h-3 w-3 ml-auto" />
                  </button>
                </li>
              </ul>
            )}
          </div>
          <button type="button" aria-label={mobileOpen ? 'Fermer' : 'Ouvrir'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted @lg:hidden">
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {['Accueil', 'Projets', 'Équipe'].map(l => (
              <li key={l}><a href="#" onClick={() => setMobileOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}