import { ChevronRight, Edit3, Ellipsis, Share2 } from 'lucide-react'

const crumbs = [
  { label: 'Projets', href: '#' },
  { label: 'NavKit', href: '#' },
  { label: 'Composants', href: '#' },
  { label: 'Navbar', current: true },
]

export default function BreadcrumbHeader() {
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="En-tête avec fil d’Ariane">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <nav aria-label="Fil d’Ariane" className="min-w-0 flex-1">
          <ol className="flex items-center gap-1 overflow-hidden text-sm">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex min-w-0 items-center gap-1">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />}
                {c.current ? (
                  <span aria-current="page" className="truncate font-medium text-foreground">{c.label}</span>
                ) : (
                  <a href={c.href} className="truncate text-muted-foreground hover:text-foreground">{c.label}</a>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-sm text-foreground hover:bg-muted">
            <Edit3 className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Éditer</span>
          </button>
          <button type="button" aria-label="Partager" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
            <Share2 className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Plus d’options" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted">
            <Ellipsis className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}