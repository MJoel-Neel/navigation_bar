import { useState } from 'react'
import { Bell, Home, Search, Settings, Star, User } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Recherche', icon: Search },
  { label: 'Favoris', icon: Star },
  { label: 'Notifications', icon: Bell },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function CircularNavigation() {
  const [active, setActive] = useState('Accueil')
  const R = 110
  const n = items.length

  return (
    <div className="@container relative flex h-80 w-full items-center justify-center overflow-hidden bg-card text-card-foreground" aria-label="Navigation circulaire">
      <div className="relative h-72 w-72">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-border" aria-hidden="true" />
        <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
          <span className="text-lg font-bold">N</span>
        </div>

        {items.map((it, i) => {
          const angle = (i / n) * Math.PI * 2 - Math.PI / 2
          const x = Math.cos(angle) * R
          const y = Math.sin(angle) * R
          const Icon = it.icon
          const isActive = active === it.label
          return (
            <button
              key={it.label}
              type="button"
              aria-label={it.label}
              title={it.label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActive(it.label)}
              className={`absolute left-1/2 top-1/2 flex h-11 w-11 items-center justify-center rounded-full border shadow-md transition-all hover:scale-110 ${
                isActive
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground hover:border-primary'
              }`}
              style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
            >
              <Icon className="h-4 w-4" />
            </button>
          )
        })}
      </div>
    </div>
  )
}