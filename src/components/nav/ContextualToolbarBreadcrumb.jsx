import { Bold, Code, Italic, Link2, List, MoreHorizontal, Redo2, Undo2 } from 'lucide-react'

export default function ContextualToolbarBreadcrumb() {
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Barre contextuelle">
      <div className="mx-auto flex h-12 max-w-6xl items-center gap-2 px-4">
        <nav aria-label="Fil d’Ariane" className="min-w-0 flex-1">
          <ol className="flex items-center gap-1 text-xs text-muted-foreground">
            <li><a href="#" className="hover:text-foreground">Espace</a></li>
            <li aria-hidden="true">/</li>
            <li><a href="#" className="hover:text-foreground">Documents</a></li>
            <li aria-hidden="true">/</li>
            <li className="truncate font-medium text-foreground">Guide d’intégration</li>
          </ol>
        </nav>
        <span className="hidden h-6 w-px bg-border @md:inline-block" aria-hidden="true" />
        <div className="hidden items-center gap-0.5 @md:flex">
          <button type="button" aria-label="Annuler" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Undo2 className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="Rétablir" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Redo2 className="h-3.5 w-3.5" /></button>
          <span className="mx-1 h-4 w-px bg-border" aria-hidden="true" />
          <button type="button" aria-label="Gras" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Bold className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="Italique" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Italic className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="Liste" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><List className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="Lien" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Link2 className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="Code" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"><Code className="h-3.5 w-3.5" /></button>
        </div>
        <button type="button" aria-label="Plus" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
          <MoreHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  )
}