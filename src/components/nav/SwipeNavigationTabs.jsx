import { useRef, useState } from 'react'

const tabs = ['Aperçu', 'Détails', 'Activité', 'Fichiers', 'Paramètres']

export default function SwipeNavigationTabs() {
  const [active, setActive] = useState(0)
  const startX = useRef(0)
  const dragging = useRef(false)

  function onPointerDown(e) {
    dragging.current = true
    startX.current = e.clientX
  }
  function onPointerUp(e) {
    if (!dragging.current) return
    dragging.current = false
    const dx = e.clientX - startX.current
    if (Math.abs(dx) < 40) return
    if (dx < 0) setActive(a => Math.min(tabs.length - 1, a + 1))
    else setActive(a => Math.max(0, a - 1))
  }

  return (
    <div className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div
        className="mx-auto max-w-6xl px-4 pt-3"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold">Swipe Tabs</span>
          <span className="hidden text-xs text-muted-foreground @md:inline">Glissez horizontalement sur les onglets</span>
        </div>

        <div className="flex gap-1 overflow-x-auto pb-px" role="tablist">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm transition-colors ${
                active === i
                  ? 'border-primary font-medium text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="rounded-xl border border-border bg-background p-4">
          <p className="text-sm text-muted-foreground">
            Onglet actif : <strong className="text-foreground">{tabs[active]}</strong>
          </p>
          <div className="mt-3 flex gap-1.5">
            {tabs.map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i === active ? 'bg-primary' : 'bg-muted'}`} aria-hidden="true" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}