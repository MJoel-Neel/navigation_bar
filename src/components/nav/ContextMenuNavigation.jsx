import { useEffect, useState } from 'react'
import { Copy, Edit3, Eye, Star, Trash2 } from 'lucide-react'

const actions = [
  { label: 'Aperçu', icon: Eye, shortcut: '↵' },
  { label: 'Modifier', icon: Edit3, shortcut: '⌘ E' },
  { label: 'Dupliquer', icon: Copy, shortcut: '⌘ D' },
  { label: 'Ajouter aux favoris', icon: Star, shortcut: '⌘ S' },
  { label: 'Supprimer', icon: Trash2, shortcut: '⌫', danger: true },
]

export default function ContextMenuNavigation() {
  const [menu, setMenu] = useState(null) // { x, y } ou null

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setMenu(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function handleContext(e) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    setMenu({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <div className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Surface avec menu contextuel">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Context
        </a>
        <span className="text-xs text-muted-foreground">Clic droit sur la zone ci-dessous</span>
      </div>

      <div
        onContextMenu={handleContext}
        onClick={() => setMenu(null)}
        className="relative min-h-55 cursor-context-menu bg-muted/30 p-6"
      >
        <p className="text-sm text-muted-foreground">
          Zone de démonstration. Faites un <strong className="text-foreground">clic droit</strong> n’importe où pour ouvrir le menu contextuel de navigation.
        </p>

        {menu && (
          <ul
            role="menu"
            className="absolute z-40 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl"
            style={{ top: menu.y, left: menu.x }}
            onClick={e => e.stopPropagation()}
          >
            {actions.map(a => {
              const Icon = a.icon
              return (
                <li key={a.label} role="none">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setMenu(null)}
                    className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-sm ${
                      a.danger ? 'text-destructive hover:bg-destructive/10' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5" /> {a.label}
                    </span>
                    <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">{a.shortcut}</kbd>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}