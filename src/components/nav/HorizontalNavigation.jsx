import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs', 'Documentation', 'Blog', 'Support', 'Entreprise', 'Partenaires', 'Carrières', 'Presse']

export default function HorizontalNavigation() {
  const [active, setActive] = useState('Accueil')
  const ref = useRef(null)
  const scroll = dir => ref.current?.scrollBy({ left: dir * 200, behavior: 'smooth' })
  return (
    <nav aria-label="Navigation horizontale" className="@container w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-2">
        <button type="button" aria-label="Défiler à gauche" onClick={() => scroll(-1)} className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <ul ref={ref} className="flex flex-1 items-center gap-0.5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden">
          {links.map(l => (
            <li key={l}>
              <button type="button" onClick={() => setActive(l)} aria-current={active === l ? 'page' : undefined}
                className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors ${active === l ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}>
                {l}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Défiler à droite" onClick={() => scroll(1)} className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  )
}