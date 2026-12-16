import { useState } from 'react'
import { Heart, Home, Plus, Search, Settings, User } from 'lucide-react'

const items = [
  { label: 'Accueil', icon: Home, angle: -150 },
  { label: 'Rechercher', icon: Search, angle: -120 },
  { label: 'Favoris', icon: Heart, angle: -90 },
  { label: 'Profil', icon: User, angle: -60 },
  { label: 'Paramètres', icon: Settings, angle: -30 },
]

export default function RadialNavigation() {
  const [open, setOpen] = useState(false)
  const R = 110

  return (
    <div className="@container relative z-20 h-80 w-full overflow-hidden bg-card text-card-foreground" aria-label="Navigation radiale">
      <div className="relative flex h-full items-end justify-center pb-8">
        {open &&
          items.map((it, i) => {
            const rad = (it.angle * Math.PI) / 180
            const x = Math.cos(rad) * R
            const y = Math.sin(rad) * R
            const Icon = it.icon
            return (
              <button
                key={it.label}
                type="button"
                aria-label={it.label}
                title={it.label}
                className="absolute bottom-15 left-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-transform hover:scale-110"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  transitionDelay: `${i * 30}ms`,
                }}
              >
                <Icon className="h-5 w-5" />
              </button>
            )
          })}

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(o => !o)}
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl"
        >
          <Plus className={`h-6 w-6 transition-transform ${open ? 'rotate-45' : ''}`} />
        </button>
      </div>
    </div>
  )
}