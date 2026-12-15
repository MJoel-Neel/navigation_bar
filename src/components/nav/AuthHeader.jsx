import { useState } from 'react'
import { ArrowLeft, X } from 'lucide-react'

export default function AuthHeader() {
  const [tipDismissed, setTipDismissed] = useState(false)

  return (
    <header className="@container relative w-full bg-card text-card-foreground" aria-label="En-tête d’authentification">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">A</span>
          Acme
        </a>

        <div className="flex items-center gap-2">
          <a href="#" className="inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour
          </a>
          <a href="#" className="inline-flex h-9 items-center rounded-lg border border-border bg-background px-3.5 text-sm font-medium text-foreground hover:bg-muted">
            Se connecter
          </a>
          <a href="#" className="inline-flex h-9 items-center rounded-lg bg-primary px-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Créer un compte
          </a>
        </div>
      </div>

      {!tipDismissed && (
        <div className="border-t border-border bg-muted/40">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2 text-xs text-muted-foreground">
            <span>
              Vous avez déjà un compte ?{' '}
              <a href="#" className="font-medium text-primary hover:underline">Connectez-vous</a>
            </span>
            <button
              type="button"
              aria-label="Fermer la suggestion"
              onClick={() => setTipDismissed(true)}
              className="rounded p-1 hover:bg-muted"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}