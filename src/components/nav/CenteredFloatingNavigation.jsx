import { useState } from 'react'
import { Compass, Heart, Home, Search, Settings, User } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Explorer', icon: Compass },
  { label: 'Favoris', icon: Heart },
  { label: 'Recherche', icon: Search },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function CenteredFloatingNavigation() {
  const [active, setActive] = useState('Accueil')
  return (
    <nav aria-label="Navigation flottante centrée" className="@container w-full px-4 py-4">
      <div className="mx-auto inline-flex max-w-full items-center gap-1 rounded-full border border-border bg-card p-1.5 text-card-foreground shadow-2xl">
        {items.map(it => {
          const Icon = it.icon
          const isActive = active === it.label
          return (
            <button key={it.label} type="button" title={it.label} aria-label={it.label} aria-current={isActive ? 'page' : undefined}
              onClick={() => setActive(it.label)}
              className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-all ${isActive ? 'bg-primary text-primary-foreground shadow-md' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
              <Icon className="h-4.5 w-4.5" />
            </button>
          )
        })}
      </div>
      <div className="mt-3 text-center text-xs text-muted-foreground">Section active : <strong className="text-foreground">{active}</strong></div>
    </nav>
  )
}