import { useState } from 'react'
import { Archive, Download, FolderInput, MoreHorizontal, Trash2, X } from 'lucide-react'

export default function ContextualActionBar() {
  const [selected, setSelected] = useState(3)

  return (
    <header className="@container relative z-20 w-full border-b border-primary/30 bg-primary/10 text-card-foreground" aria-label="Barre d’actions contextuelle">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">{selected}</span>
          <span>sélectionné{selected > 1 ? 's' : ''}</span>
        </div>

        <span className="hidden h-6 w-px bg-border @md:inline-block" aria-hidden="true" />

        <ul className="hidden items-center gap-1 @md:flex">
          <li>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm text-foreground hover:bg-background">
              <FolderInput className="h-3.5 w-3.5" /> Déplacer
            </button>
          </li>
          <li>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm text-foreground hover:bg-background">
              <Archive className="h-3.5 w-3.5" /> Archiver
            </button>
          </li>
          <li>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm text-foreground hover:bg-background">
              <Download className="h-3.5 w-3.5" /> Exporter
            </button>
          </li>
          <li>
            <button type="button" className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm text-destructive hover:bg-destructive/10">
              <Trash2 className="h-3.5 w-3.5" /> Supprimer
            </button>
          </li>
        </ul>

        <div className="ml-auto flex items-center gap-1">
          <button type="button" aria-label="Plus d’actions" className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground">
            <MoreHorizontal className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Tout désélectionner" onClick={() => setSelected(0)} className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}