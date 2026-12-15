import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function NotFoundIllustration({ className = 'h-auto w-full' }) {
  return (
    <svg viewBox="0 0 360 220" fill="none" aria-hidden="true" className={className}>
      {/* Fenêtre */}
      <rect
        x="24" y="16" width="312" height="188" rx="18"
        stroke="currentColor" strokeOpacity="0.22" strokeWidth="2"
      />
      <line
        x1="24" y1="52" x2="336" y2="52"
        stroke="currentColor" strokeOpacity="0.22" strokeWidth="2"
      />
      <circle cx="42" cy="34" r="3.5" fill="var(--primary)" />
      <circle cx="56" cy="34" r="3.5" fill="currentColor" fillOpacity="0.3" />
      <circle cx="70" cy="34" r="3.5" fill="currentColor" fillOpacity="0.3" />

      {/* Barre de navigation */}
      <circle cx="52" cy="82" r="6" fill="var(--primary)" />
      <rect x="66" y="76" width="52" height="12" rx="6" fill="currentColor" fillOpacity="0.22" />

      {/* Lien cassé : deux moitiés + éclat */}
      <rect
        x="128" y="76" width="22" height="12" rx="6"
        stroke="var(--primary)" strokeWidth="2"
      />
      <path
        d="M152 80 l2.5 4 l2.5 -4 l2.5 4 l2.5 -4"
        stroke="var(--primary)" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <rect
        x="164" y="76" width="22" height="12" rx="6"
        stroke="var(--primary)" strokeWidth="2"
      />

      <rect x="200" y="76" width="46" height="12" rx="6" fill="currentColor" fillOpacity="0.18" />
      <rect x="256" y="76" width="58" height="12" rx="6" fill="currentColor" fillOpacity="0.18" />

      {/* Lignes de contenu */}
      <rect x="52" y="112" width="140" height="9" rx="4.5" fill="currentColor" fillOpacity="0.15" />
      <rect x="52" y="128" width="104" height="9" rx="4.5" fill="currentColor" fillOpacity="0.11" />
      <rect x="52" y="144" width="160" height="9" rx="4.5" fill="currentColor" fillOpacity="0.08" />
      <rect x="52" y="160" width="80" height="9" rx="4.5" fill="currentColor" fillOpacity="0.06" />

      {/* Badge erreur */}
      <circle cx="300" cy="176" r="22" fill="var(--primary)" />
      <path
        d="M300 166 v11"
        stroke="var(--primary-foreground)" strokeWidth="3" strokeLinecap="round"
      />
      <circle cx="300" cy="184" r="2" fill="var(--primary-foreground)" />
    </svg>
  )
}

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center py-10 text-center sm:py-16">
      <div className="w-full max-w-md text-foreground">
        <NotFoundIllustration />
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        Erreur 404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Cette page s’est perdue en navigation
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
        Le lien que vous avez suivi est cassé ou la page a été déplacée.
        Retournez à l’accueil ou explorez la bibliothèque de composants.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Link to="/" className={cn(buttonVariants())}>
          <Home className="mr-1.5 h-4 w-4" />
          Retour à l’accueil
        </Link>
        <Link to="/explore" className={cn(buttonVariants({ variant: 'outline' }))}>
          Explorer la bibliothèque
        </Link>
      </div>
    </div>
  )
}