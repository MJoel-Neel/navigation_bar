import { useState } from 'react'
import { Plus, Share2, HelpCircle, X } from 'lucide-react'

const actions = [
  { label: 'Nouveau', icon: Plus },
  { label: 'Partager', icon: Share2 },
  { label: 'Aide', icon: HelpCircle },
]

export default function FloatingActionNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="@container relative flex h-72 w-full flex-col overflow-hidden rounded-lg border border-border bg-muted/20 text-card-foreground">
      <div className="flex-1 p-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Zone d’application</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Le bouton flottant reste dans le parent et déploie ses actions vers le haut.
          </p>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
        {open && (
          <ul className="flex flex-col items-end gap-2">
            {actions.map(a => {
              const Icon = a.icon
              return (
                <li key={a.label}>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm text-card-foreground shadow-md hover:bg-muted"
                  >
                    <Icon className="h-4 w-4" /> {a.label}
                  </button>
                </li>
              )
            })}
          </ul>
        )}

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Fermer les actions' : 'Ouvrir les actions'}
          onClick={() => setOpen(o => !o)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
        >
          {open ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </button>
      </div>
    </div>
  )
}