import { useState } from 'react'
import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Compte' },
  { id: 2, label: 'Profil' },
  { id: 3, label: 'Préférences' },
  { id: 4, label: 'Confirmation' },
]

export default function ProgressiveNavigation() {
  const [current, setCurrent] = useState(1)
  return (
    <nav aria-label="Navigation par étapes" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-4xl px-4 py-4">
        <ol className="flex items-center">
          {steps.map((s, i) => {
            const done = s.id < current
            const active = s.id === current
            return (
              <li key={s.id} className="flex flex-1 items-center">
                <button type="button" onClick={() => setCurrent(s.id)} aria-current={active ? 'step' : undefined} className="group flex flex-col items-center gap-1">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors ${
                    done ? 'border-primary bg-primary text-primary-foreground'
                    : active ? 'border-primary bg-background text-primary'
                    : 'border-border bg-background text-muted-foreground'
                  }`}>
                    {done ? <Check className="h-4 w-4" /> : s.id}
                  </span>
                  <span className={`text-[11px] ${active ? 'font-medium text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
                </button>
                {i < steps.length - 1 && (
                  <div className={`mx-2 h-0.5 flex-1 ${s.id < current ? 'bg-primary' : 'bg-border'}`} aria-hidden="true" />
                )}
              </li>
            )
          })}
        </ol>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Étape {current} sur {steps.length} — {steps[current - 1].label}
        </p>
      </div>
    </nav>
  )
}