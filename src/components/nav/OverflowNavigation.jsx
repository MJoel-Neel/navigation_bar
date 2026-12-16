import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Documentation', 'Blog', 'Support', 'Entreprise', 'Partenaires', 'Carrières']

export default function OverflowNavigation() {
  const ref = useRef(null)
  const [can, setCan] = useState({ left: false, right: true })

  const update = () => {
    const el = ref.current
    if (!el) return
    setCan({ left: el.scrollLeft > 0, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 })
  }

  useEffect(() => { update() }, [])

  return (
    <nav aria-label="Navigation à débordement" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="relative mx-auto flex max-w-6xl items-center gap-1 px-2">
        <a href="#" className="flex shrink-0 items-center gap-2 px-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Overflow
        </a>
        <div className="relative min-w-0 flex-1">
          <button type="button" aria-label="Défiler à gauche" disabled={!can.left} onClick={() => ref.current?.scrollBy({ left: -200, behavior: 'smooth' })}
            className={`absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-card p-1 shadow-md ${can.left ? '' : 'opacity-0'}`}>
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <ul ref={ref} onScroll={update} className="flex items-center gap-0.5 overflow-x-auto px-8 py-3 scrollbar-none [&::-webkit-scrollbar]:hidden">
            {links.map(l => (
              <li key={l}><a href="#" className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
          <button type="button" aria-label="Défiler à droite" disabled={!can.right} onClick={() => ref.current?.scrollBy({ left: 200, behavior: 'smooth' })}
            className={`absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-card p-1 shadow-md ${can.right ? '' : 'opacity-0'}`}>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </nav>
  )
}