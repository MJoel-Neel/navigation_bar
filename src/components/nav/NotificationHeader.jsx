import { useEffect, useId, useRef, useState } from 'react'
import { Bell, Menu, X } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Tarifs', 'Docs']
const notifications = [
  { id: 1, title: 'Nouveau commentaire', body: 'Sur votre article « Hooks »', time: '2 min' },
  { id: 2, title: 'Facture disponible', body: 'Votre reçu de décembre', time: '1 h' },
  { id: 3, title: 'Mise à jour sécurité', body: 'Appliquée automatiquement', time: '3 h' },
]

export default function NotificationHeader() {
  const [open, setOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const menuId = useId()
  const notifRef = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setNotifOpen(false) } }
    function onClick(e) { if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec notifications">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Notify
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {links.map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="relative" ref={notifRef}>
            <button type="button" aria-label={`Notifications (${notifications.length} non lues)`} aria-expanded={notifOpen} onClick={() => setNotifOpen(o => !o)} className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="h-4 w-4" />
              {notifications.length > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-card" aria-hidden="true" />}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full z-40 mt-1 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <span className="text-sm font-semibold">Notifications</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">{notifications.length}</span>
                </div>
                <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                  {notifications.map(n => (
                    <li key={n.id}>
                      <a href="#" onClick={() => setNotifOpen(false)} className="block px-4 py-3 hover:bg-muted">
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