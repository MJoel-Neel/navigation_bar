import { Clock, Command, Search, Wifi } from 'lucide-react'

export default function CommandBarNav() {
  return (
    <nav aria-label="Barre de commandes" className="@container w-full border-b border-border bg-muted/40 text-card-foreground backdrop-blur">
      <div className="mx-auto flex h-10 max-w-6xl items-center gap-2 px-4 text-xs">
        <a href="#" className="flex items-center gap-1.5 font-medium text-foreground">
          <Command className="h-3.5 w-3.5" />
          <span className="hidden @md:inline">CommandBar</span>
        </a>
        <span className="hidden h-4 w-px bg-border @md:inline-block" aria-hidden="true" />
        <button type="button" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground">
          <Search className="h-3.5 w-3.5" />
          <span className="hidden @lg:inline">Rechercher</span>
        </button>
        <div className="ml-auto flex items-center gap-3 text-muted-foreground">
          <span className="hidden items-center gap-1 @md:inline-flex"><Clock className="h-3 w-3" /> 14:32</span>
          <span className="hidden items-center gap-1 @lg:inline-flex"><Wifi className="h-3 w-3" /> En ligne</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">JD</span>
        </div>
      </div>
    </nav>
  )
}