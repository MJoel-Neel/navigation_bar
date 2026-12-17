import { useState } from 'react'
import { Filter, Plus, Share2, Trash2 } from 'lucide-react'

const pages = {
  list: { title: 'Tous les projets', actions: ['Filtrer', 'Nouveau'], bulk: false },
  detail: { title: 'NavKit', actions: ['Partager', 'Modifier'], bulk: false },
  selection: { title: '3 éléments sélectionnés', actions: ['Archiver', 'Supprimer'], bulk: true },
}

export default function ContextualHeader() {
  const [mode, setMode] = useState('list')
  const current = pages[mode]
  return (
    <header className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Header contextuel">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" />
          <span className="text-base font-semibold">{current.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <select value={mode} onChange={e => setMode(e.target.value)} aria-label="Contexte"
            className="hidden rounded-md border border-border bg-background px-2 py-1 text-xs @md:block">
            <option value="list">Vue liste</option>
            <option value="detail">Vue détail</option>
            <option value="selection">Sélection</option>
          </select>
          {current.bulk ? (
            <>
              <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-sm hover:bg-muted">
                <Filter className="h-3.5 w-3.5" /> Archiver
              </button>
              <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-md bg-destructive px-3 text-sm text-destructive-foreground hover:bg-destructive/90">
                <Trash2 className="h-3.5 w-3.5" /> Supprimer
              </button>
            </>
          ) : (
            <>
              <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-sm hover:bg-muted">
                <Share2 className="h-3.5 w-3.5" /> Partager
              </button>
              <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground">
                <Plus className="h-3.5 w-3.5" /> Nouveau
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}