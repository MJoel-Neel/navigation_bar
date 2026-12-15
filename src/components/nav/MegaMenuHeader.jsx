import { useEffect, useRef, useState } from 'react'

const pages = [
  { title: 'Dashboard', desc: 'Vue d’ensemble' },
  { title: 'Analytics', desc: 'Mesures temps réel' },
  { title: 'Rapports', desc: 'Exports et historique' },
]
const components = [
  { title: 'Boutons', desc: 'Actions' },
  { title: 'Cartes', desc: 'Conteneurs' },
  { title: 'Formulaires', desc: 'Saisie' },
]

export default function MegaMenuHeader() {
  const [open, setOpen] = useState(null)
  const ref = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') setOpen(null) }
    function onClick(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  return (
    <header ref={ref} className="bg-white border-b border-slate-200" aria-label="En-tête principal">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-6">
        <a href="#" className="font-semibold text-slate-900">Brand</a>
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-1">
          <button type="button" aria-expanded={open === 'pages'} aria-controls="mega-pages"
            onClick={() => setOpen(open === 'pages' ? null : 'pages')}
            className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100">
            Pages
          </button>
          <button type="button" aria-expanded={open === 'components'} aria-controls="mega-components"
            onClick={() => setOpen(open === 'components' ? null : 'components')}
            className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100">
            Composants
          </button>
          <a href="#" className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-100">Tarifs</a>
        </nav>
      </div>
      {open === 'pages' && (
        <div id="mega-pages" className="border-t border-slate-200 bg-white">
          <ul className="max-w-6xl mx-auto px-4 py-4 grid sm:grid-cols-3 gap-2">
            {pages.map(p => (
              <li key={p.title}>
                <a href="#" className="block p-3 rounded-lg hover:bg-slate-50">
                  <div className="font-medium text-slate-900 text-sm">{p.title}</div>
                  <div className="text-slate-500 text-xs">{p.desc}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {open === 'components' && (
        <div id="mega-components" className="border-t border-slate-200 bg-white">
          <ul className="max-w-6xl mx-auto px-4 py-4 grid sm:grid-cols-3 gap-2">
            {components.map(p => (
              <li key={p.title}>
                <a href="#" className="block p-3 rounded-lg hover:bg-slate-50">
                  <div className="font-medium text-slate-900 text-sm">{p.title}</div>
                  <div className="text-slate-500 text-xs">{p.desc}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}