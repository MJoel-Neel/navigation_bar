import { useState } from 'react'
import { Bell, Folder, Home, Search, Settings, User, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: Folder },
  { label: 'Équipe', icon: Users },
  { label: 'Recherche', icon: Search },
  { label: 'Notifications', icon: Bell },
  { label: 'Profil', icon: User },
  { label: 'Paramètres', icon: Settings },
]

export default function VerticalNavigation() {
  const [active, setActive] = useState('Accueil')
  return (
    <nav aria-label="Navigation verticale" className="@container w-full max-w-xs rounded-xl border border-border bg-card p-2 text-card-foreground shadow-sm">
      <div className="mb-2 flex items-center gap-2 px-2 py-1.5">
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground">V</span>
        <span className="text-sm font-semibold">Vertical</span>
      </div>
      <ul className="space-y-0.5">
        {items.map(it => {
          const Icon = it.icon
          const isActive = it.label === active
          return (
            <li key={it.label}>
              <button type="button" onClick={() => setActive(it.label)} aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                <Icon className="h-4 w-4 shrink-0" />
                {it.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}