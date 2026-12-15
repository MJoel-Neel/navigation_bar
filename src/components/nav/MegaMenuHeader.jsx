import { useEffect, useRef, useState } from 'react'

const pages = [
  { title: 'Dashboard', desc: 'Vue d’ensemble', svg: 'm1' },
  { title: 'Analytics', desc: 'Mesures temps réel', svg: 'm2' },
  { title: 'Rapports', desc: 'Exports et historique', svg: 'm3' },
]
const components = [
  { title: 'Boutons', desc: 'Actions', svg: 'c1' },
  { title: 'Cartes', desc: 'Conteneurs', svg: 'c2' },
  { title: 'Formulaires', desc: 'Saisie', svg: 'c3' },
]

function ThumbSvg({ variant }) {
  // SVG modifiable — remplacez par vos visuels définitifs
  const colors = {
    m1: ['#f43f5e', '#881337'],
    m2: ['#fb7185', '#4c0519'],
    m3: ['#fda4af', '#7f1d1d'],
    c1: ['#e11d48', '#3b0764'],
    c2: ['#fb7185', '#9f1239'],
    c3: ['#f472b6', '#500724'],
  }[variant] || ['#f43f5e', '#1f0a10']
  return (
    <svg viewBox="0 0 120 68" className="w-full h-16 rounded-lg border border-rose-500/20">
      <defs>
        <linearGradient id={`g-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors[0]} stopOpacity="0.85" />
          <stop offset="100%" stopColor={colors[1]} stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="120" height="68" rx="8" fill={`url(#g-${variant})`} />
      <rect x="10" y="12" width="44" height="6" rx="3" fill="white" opacity="0.85" />
      <rect x="10" y="24" width="80" height="4" rx="2" fill="white" opacity="0.45" />
      <rect x="10" y="34" width="60" height="4" rx="2" fill="white" opacity="0.3" />
      <circle cx="98" cy="46" r="12" fill="white" opacity="0.18" />
    </svg>
  )
}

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
    <header ref={ref} className="bg-[#190b10] border-b border-rose-900/40 text-rose-50 relative z-30" aria-label="En-tête principal">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-6">
        <a href="#" className="font-semibold">Brand</a>
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-1">
          <button
            type="button"
            aria-expanded={open === 'pages'}
            onClick={() => setOpen(open === 'pages' ? null : 'pages')}
            className="px-3.5 py-2 rounded-lg text-sm text-rose-100/80 hover:text-white hover:bg-rose-500/10 transition-colors"
          >
            Pages ▾
          </button>
          <button
            type="button"
            aria-expanded={open === 'components'}
            onClick={() => setOpen(open === 'components' ? null : 'components')}
            className="px-3.5 py-2 rounded-lg text-sm text-rose-100/80 hover:text-white hover:bg-rose-500/10 transition-colors"
          >
            Composants ▾
          </button>
          <a href="#" className="px-3.5 py-2 rounded-lg text-sm text-rose-100/80 hover:text-white hover:bg-rose-500/10">Tarifs</a>
        </nav>
      </div>

      {open === 'pages' && (
        <div className="absolute left-0 right-0 border-t border-rose-900/40 bg-[#1b0c12] shadow-2xl">
          <ul className="max-w-6xl mx-auto px-4 py-4 grid sm:grid-cols-3 gap-3">
            {pages.map(p => (
              <li key={p.title}>
                <a href="#" className="block p-3 rounded-xl hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors">
                  <ThumbSvg variant={p.svg} />
                  <div className="font-medium text-sm text-white mt-2">{p.title}</div>
                  <div className="text-xs text-rose-200/60">{p.desc}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {open === 'components' && (
        <div className="absolute left-0 right-0 border-t border-rose-900/40 bg-[#1b0c12] shadow-2xl">
          <ul className="max-w-6xl mx-auto px-4 py-4 grid sm:grid-cols-3 gap-3">
            {components.map(p => (
              <li key={p.title}>
                <a href="#" className="block p-3 rounded-xl hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-colors">
                  <ThumbSvg variant={p.svg} />
                  <div className="font-medium text-sm text-white mt-2">{p.title}</div>
                  <div className="text-xs text-rose-200/60">{p.desc}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}