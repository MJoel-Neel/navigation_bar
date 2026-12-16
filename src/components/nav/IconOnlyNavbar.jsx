import { useEffect, useId, useState } from 'react'
import { Bell, Home, Plus, Search, Settings, User } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home, active: true },
  { label: 'Rechercher', icon: Search },
  { label: 'Ajouter', icon: Plus },
  { label: 'Notifications', icon: Bell, badge: 3 },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function IconOnlyNavbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation icônes">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-4">
        {items.map(it => {
          const Icon = it.icon
          return (
            <button
              key={it.label}
              type="button"
              aria-label={it.label}
              title={it.label}
              aria-current={it.active ? 'page' : undefined}
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors ${
                it.active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
              {it.badge && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground ring-2 ring-card">
                  {it.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
      {open && <div id={menuId} />}
    </nav>
  )
}