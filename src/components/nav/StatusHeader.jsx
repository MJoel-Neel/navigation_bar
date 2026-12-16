import { useState } from 'react'
import { Activity, ChevronDown, CircleDot, GitBranch } from 'lucide-react'

const environments = [
  { id: 'prod', label: 'Production', status: 'ok', branch: 'main', version: 'v2.4.1' },
  { id: 'staging', label: 'Staging', status: 'degraded', branch: 'develop', version: 'v2.5.0-rc.1' },
  { id: 'dev', label: 'Développement', status: 'ok', branch: 'feature/nav', version: 'v2.5.0-dev' },
]

const statusStyles = {
  ok: 'bg-emerald-500 text-emerald-600 dark:text-emerald-400',
  degraded: 'bg-amber-500 text-amber-600 dark:text-amber-400',
  down: 'bg-destructive text-destructive',
}

export default function StatusHeader() {
  const [env, setEnv] = useState('prod')
  const [open, setOpen] = useState(false)
  const current = environments.find(e => e.id === env)

  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec indicateur de statut">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 text-sm font-semibold">
          <Activity className="h-4 w-4 text-primary" /> StatusKit
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-border bg-background px-2.5 py-1 text-xs @md:flex">
          <span className={`h-2 w-2 rounded-full ${statusStyles[current.status]}`} aria-hidden="true" />
          <span className="font-medium">{current.status === 'ok' ? 'Opérationnel' : 'Dégradé'}</span>
          <span className="text-muted-foreground">· {current.version}</span>
        </div>

        <nav aria-label="Navigation principale" className="hidden @xl:flex">
          <ul className="flex items-center gap-1">
            {['Vue d’ensemble', 'Déploiements', 'Incidents', 'Logs'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <button type="button" aria-label={`Environnement : ${current.label}`} aria-expanded={open} onClick={() => setOpen(o => !o)} className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium hover:bg-muted">
              <CircleDot className={`h-3 w-3 ${statusStyles[current.status]}`} />
              {current.label}
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {open && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden="true" />
                <ul role="listbox" className="absolute right-0 top-full z-50 mt-1 w-64 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                  {environments.map(e => (
                    <li key={e.id}>
                      <button type="button" role="option" aria-selected={env === e.id} onClick={() => { setEnv(e.id); setOpen(false) }} className={`flex w-full items-start gap-2 rounded-md px-2.5 py-2 text-left text-sm ${env === e.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                        <CircleDot className={`mt-0.5 h-3 w-3 shrink-0 ${statusStyles[e.status]}`} />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{e.label}</span>
                          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                            <GitBranch className="h-2.5 w-2.5" /> {e.branch} · {e.version}
                          </span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}