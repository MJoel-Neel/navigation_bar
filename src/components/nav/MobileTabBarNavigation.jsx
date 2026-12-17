import { useState } from 'react'
import { Compass, Heart, Home, MessageSquare, User } from 'lucide-react'

const tabs = [
  { label: 'Accueil', icon: Home },
  { label: 'Explorer', icon: Compass },
  { label: 'Favoris', icon: Heart },
  { label: 'Messages', icon: MessageSquare, badge: 4 },
  { label: 'Profil', icon: User },
]

export default function MobileTabBarNavigation() {
  const [active, setActive] = useState('Accueil')
  return (
    <nav aria-label="Tab bar mobile" className="@container w-full border-t border-border bg-card/95 text-card-foreground backdrop-blur">
      <ul className="mx-auto flex max-w-md items-center justify-around px-2 py-1.5">
        {tabs.map(t => {
          const Icon = t.icon
          const isActive = active === t.label
          return (
            <li key={t.label}>
              <button
                type="button"
                onClick={() => setActive(t.label)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[10px] font-medium transition-all ${
                  isActive ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {t.label}
                {t.badge && (
                  <span className="absolute right-1 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-semibold text-primary-foreground">
                    {t.badge}
                  </span>
                )}
                {isActive && <span className="absolute -bottom-1 h-1 w-5 rounded-full bg-primary" aria-hidden="true" />}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}