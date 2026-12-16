import { useState } from 'react'
import { FolderKanban, Home, Settings, Users } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function BottomNavbar() {
  const [active, setActive] = useState('Accueil')
  return (
    <nav aria-label="Navigation inférieure" className="@container w-full border-t border-border bg-card text-card-foreground shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <ul className="mx-auto grid max-w-2xl grid-cols-4">
        {items.map(it => {
          const Icon = it.icon
          const isActive = active === it.label
          return (
            <li key={it.label}>
              <button type="button" aria-current={isActive ? 'page' : undefined} onClick={() => setActive(it.label)}
                className={`flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px] ${isActive ? 'font-medium text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                <Icon className="h-4 w-4" />
                {it.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}