import { useRef, useState } from 'react'

const tabs = ['Accueil', 'Découvrir', 'Favoris', 'Profil']

export default function SwipeableTabNav() {
  const [active, setActive] = useState(0)
  const startX = useRef(0)
  const dragging = useRef(false)

  function onPointerDown(e) { dragging.current = true; startX.current = e.clientX }
  function onPointerUp(e) {
    if (!dragging.current) return
    dragging.current = false
    const dx = e.clientX - startX.current
    if (Math.abs(dx) < 40) return
    setActive(a => dx < 0 ? Math.min(tabs.length - 1, a + 1) : Math.max(0, a - 1))
  }

  return (
    <nav aria-label="Onglets swipeable" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-md px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">Swipe</span>
          <div className="flex gap-1">
            {tabs.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === active ? 'w-4 bg-primary' : 'w-1.5 bg-muted-foreground/40'}`} aria-hidden="true" />
            ))}
          </div>
        </div>
        <div onPointerDown={onPointerDown} onPointerUp={onPointerUp}
          className="mt-3 flex touch-pan-y select-none justify-between rounded-full bg-muted/50 p-1" role="tablist">
          {tabs.map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={active === i} onClick={() => setActive(i)}
              className={`flex-1 rounded-full px-3 py-2 text-xs font-medium transition-all ${active === i ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>{t}</button>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Onglet actif : <strong className="text-foreground">{tabs[active]}</strong></p>
      </div>
    </nav>
  )
}