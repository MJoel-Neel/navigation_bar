import { useEffect, useRef, useState } from 'react'
import { Bell, Check, CheckCheck, Heart, Menu, MessageSquare, Settings, UserPlus, X } from 'lucide-react'

const groups = {
  all: [
    { id: 1, kind: 'mention', title: 'Sarah vous a mentionné', body: 'Sur le projet NavKit', time: '2 min' },
    { id: 2, kind: 'follow', title: 'Marc a rejoint votre équipe', body: 'Rôle : Développeur', time: '1 h' },
    { id: 3, kind: 'like', title: 'Léa a aimé votre composant', body: 'Dark Glass Navbar', time: '3 h' },
  ],
  unread: [
    { id: 1, kind: 'mention', title: 'Sarah vous a mentionné', body: 'Sur le projet NavKit', time: '2 min' },
  ],
  mentions: [
    { id: 1, kind: 'mention', title: 'Sarah vous a mentionné', body: 'Sur le projet NavKit', time: '2 min' },
  ],
}

const kindIcon = { mention: MessageSquare, follow: UserPlus, like: Heart }

export default function NavigationWithNotificationCenter() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('all')
  const [mobileOpen, setMobileOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && (setOpen(false), setMobileOpen(false))
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const list = groups[tab]
  return (
    <header ref={ref} className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation avec centre de notifications">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> NotifCenter
        </a>
        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-0.5">
            {['Accueil', 'Projets', 'Équipe'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <div className="relative">
            <button type="button" aria-label={`Notifications (${groups.all.length})`} aria-expanded={open} onClick={() => setOpen(o => !o)}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">{groups.unread.length}</span>
            </button>
            {open && (
              <div className="absolute right-0 top-full z-50 mt-1 w-95 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <span className="text-sm font-semibold">Notifications</span>
                  <button type="button" onClick={() => setOpen(false)} className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div role="tablist" className="flex items-center gap-0.5 border-b border-border px-2">
                  {[
                    { id: 'all', label: 'Toutes' },
                    { id: 'unread', label: 'Non lues' },
                    { id: 'mentions', label: 'Mentions' },
                  ].map(t => (
                    <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                      className={`border-b-2 px-3 py-2 text-xs font-medium ${tab === t.id ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                  {list.map(n => {
                    const Icon = kindIcon[n.kind]
                    return (
                      <li key={n.id}>
                        <a href="#" onClick={() => setOpen(false)} className="flex items-start gap-3 px-4 py-3 hover:bg-muted">
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate text-sm font-medium">{n.title}</span>
                              <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                            </div>
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">{n.body}</p>
                          </div>
                        </a>
                      </li>
                    )
                  })}
                </ul>
                <div className="flex items-center justify-between gap-2 border-t border-border bg-muted/40 px-3 py-2">
                  <button type="button" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-background hover:text-foreground">
                    <CheckCheck className="h-3.5 w-3.5" /> Tout marquer comme lu
                  </button>
                  <button type="button" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-background hover:text-foreground">
                    <Settings className="h-3.5 w-3.5" /> Préférences
                  </button>
                </div>
              </div>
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