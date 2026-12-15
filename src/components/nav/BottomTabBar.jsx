import { useState } from 'react'
import { Home, Search, Star, User } from 'lucide-react'

const tabs = [
  { label: 'Accueil', icon: Home },
  { label: 'Recherche', icon: Search },
  { label: 'Favoris', icon: Star },
  { label: 'Profil', icon: User },
]

export default function BottomTabBar() {
  const [active, setActive] = useState('Accueil')

  return (
    <nav
      aria-label="Navigation mobile"
      className="w-full border-t border-border bg-card/95 text-card-foreground shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map(t => {
          const Icon = t.icon
          return (
            <li key={t.label}>
              <button
                type="button"
                onClick={() => setActive(t.label)}
                aria-current={active === t.label ? 'page' : undefined}
                className={`flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px] transition-colors ${
                  active === t.label
                    ? 'font-medium text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}