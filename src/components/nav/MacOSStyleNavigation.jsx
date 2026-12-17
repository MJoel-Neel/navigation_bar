import { useEffect, useRef, useState } from 'react'
import { Apple, Battery, Search, Wifi } from 'lucide-react'

const menus = {
  Finder: ['Nouvelle fenêtre', 'Nouvel onglet', 'Fermer la fenêtre'],
  Fichier: ['Nouveau', 'Ouvrir', 'Enregistrer', 'Imprimer'],
  Édition: ['Annuler', 'Rétablir', 'Copier', 'Coller'],
  Affichage: ['Plein écran', 'Zoom +', 'Zoom −'],
  Fenêtre: ['Réduire', 'Agrandir', 'Tout afficher'],
}

export default function MacOSStyleNavigation() {
  const [open, setOpen] = useState(null)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(null)
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(null)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <nav ref={ref} aria-label="Barre de menus macOS" className="@container relative z-20 w-full border-b border-border bg-background/80 text-foreground backdrop-blur-xl">
      <div className="flex h-7 items-center gap-0.5 px-2 text-[13px] font-medium">
        <button type="button" aria-label="Menu Apple" className="flex h-full items-center px-2 hover:bg-primary hover:text-primary-foreground">
          <Apple className="h-3.5 w-3.5" />
        </button>
        {Object.keys(menus).map(name => (
          <div key={name} className="relative h-full">
            <button type="button" aria-expanded={open === name} onClick={() => setOpen(open === name ? null : name)}
              className={`flex h-full items-center px-2.5 text-[13px] ${name === 'Finder' ? 'font-semibold' : 'font-normal'} hover:bg-primary hover:text-primary-foreground`}>
              {name}
            </button>
            {open === name && (
              <ul className="absolute left-0 top-full z-40 mt-0.5 min-w-50 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                {menus[name].map(item => (
                  <li key={item}>
                    <button type="button" onClick={() => setOpen(null)} className="block w-full rounded-md px-3 py-1.5 text-left text-[13px] hover:bg-primary hover:text-primary-foreground">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <div className="ml-auto flex items-center gap-3 px-2 text-foreground">
          <Battery className="h-3.5 w-3.5" />
          <Wifi className="h-3.5 w-3.5" />
          <Search className="h-3.5 w-3.5" />
          <span className="text-[12px]">Jeu. 17 déc. 14:32</span>
        </div>
      </div>
    </nav>
  )
}