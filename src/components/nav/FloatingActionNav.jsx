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
    <div className="flex flex-col items-end gap-2">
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
  )
}