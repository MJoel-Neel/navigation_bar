import { useEffect, useId, useRef, useState } from 'react'
import { Bell, ChevronDown, Menu, Search, X } from 'lucide-react'

const notifications = [
  { id: 1, title: 'Nouveau message', body: 'De Sarah Klein', time: '1 min' },
  { id: 2, title: 'Invitation', body: 'Projet « Refonte »', time: '1 h' },
]

export default function SearchNotificationProfileHeader() {
  const [open, setOpen] = useState(false)
  const [panel, setPanel] = useState(null)
  const menuId = useId()
  const panelRef = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setPanel(null) } }
    function onClick(e) { if (panelRef.current && !panelRef.current.contains(e.target)) setPanel(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête complet">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Complete
        </a>

        <form role="search" onSubmit={e => e.preventDefault()} className="hidden min-w-0 flex-1 @lg:block">
          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" aria-label="Rechercher" placeholder="Rechercher partout..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary" />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1" ref={panelRef}>
          <div className="relative">
            <button type="button" aria-label={`Notifications (${notifications.length})`} aria-expanded={panel === 'notif'} onClick={() => setPanel(p => p === 'notif' ? null : 'notif')} className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card" aria-hidden="true" />
            </button>
            {panel === 'notif' && (
              <div className="absolute right-0 top-full z-40 mt-1 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl">
                <div className="border-b border-border px-4 py-3 text-sm font-semibold">Notifications</div>
                <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                  {notifications.map(n => (
                    <li key={n.id}>
                      <a href="#" onClick={() => setPanel(null)} className="block px-4 py-3 hover:bg-muted">
                        <div className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate text-sm font-medium">{n.title}</span>
                              <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                            </div>
                            <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
                          </div>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="relative">
            <button type="button" aria-label="Menu du profil" aria-expanded={panel === 'profile'} onClick={() => setPanel(p => p === 'profile' ? null : 'profile')} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background p-1 pr-2 hover:bg-muted">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {panel === 'profile' && (
              <div className="absolute right-0 top-full z-40 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <div className="border-b border-border px-3 py-2">
                  <div className="text-sm font-semibold">Julien D.</div>
                  <div className="text-xs text-muted-foreground">julien@example.com</div>
                </div>
                <ul className="py-1">
                  {['Profil', 'Paramètres', 'Se déconnecter'].map(l => (
                    <li key={l}><a href="#" onClick={() => setPanel(null)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
                  ))}
                </ul>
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
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input type="search" placeholder="Rechercher partout..." className="h-10 w-full rounded-lg border border-border bg-muted/50 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
          </div>
          <ul className="space-y-1">
            {['Accueil', 'Produits', 'Tarifs', 'Support'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}