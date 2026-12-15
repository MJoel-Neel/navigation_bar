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
    <div className="@container relative flex h-72 w-full flex-col overflow-hidden rounded-lg border border-border bg-muted/20 text-card-foreground">
      <div className="flex-1 p-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Écran mobile</p>
          <h3 className="mt-1 text-lg font-semibold">{active}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Contenu de démonstration. La barre d’onglets reste contenue dans son parent.
          </p>
        </div>
      </div>

      <nav aria-label="Navigation mobile" className="mt-auto border-t border-border bg-card/95 backdrop-blur">
        <ul className="mx-auto grid max-w-md grid-cols-4">
          {tabs.map(t => {
            const Icon = t.icon
            return (
              <li key={t.label}>
                <button
                  type="button"
                  onClick={() => setActive(t.label)}
                  aria-current={active === t.label ? 'page' : undefined}
                  className={`flex w-full flex-col items-center gap-0.5 py-3 text-[11px] transition-colors ${
                    active === t.label ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'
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
    </div>
  )
}