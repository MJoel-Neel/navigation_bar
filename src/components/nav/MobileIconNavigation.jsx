import { useState } from 'react'
import { Bell, Home, MessageSquare, Search, User } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Rechercher', icon: Search },
  { label: 'Messages', icon: MessageSquare, badge: 2 },
  { label: 'Notifications', icon: Bell, badge: 5 },
  { label: 'Profil', icon: User },
]

export default function MobileIconNavigation() {
  const [active, setActive] = useState('Accueil')
  return (
    <nav aria-label="Navigation mobile à icônes" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex max-w-md items-center justify-around px-2 py-2">
        {items.map(it => {
          const Icon = it.icon
          const isActive = active === it.label
          return (
            <button key={it.label} type="button" title={it.label} aria-label={it.label} aria-current={isActive ? 'page' : undefined} onClick={() => setActive(it.label)}
              className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              <Icon className="h-5 w-5" />
              {it.badge && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground ring-2 ring-card">
                  {it.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}