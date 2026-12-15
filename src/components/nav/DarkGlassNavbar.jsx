import { useState } from 'react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs']

export default function DarkGlassNavbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="sticky top-0 z-30 bg-slate-900/70 backdrop-blur-md border-b border-white/10" aria-label="Navigation principale">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-white font-semibold tracking-tight">Brand</a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l}>
              <a href="#" className="text-slate-300 hover:text-white text-sm">{l}</a>
            </li>
          ))}
        </ul>
        <a href="#" className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-white text-slate-900 text-sm font-medium">Essayer</a>
        <button type="button" aria-label="Ouvrir le menu" aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="md:hidden text-white p-2">
          <span className="block w-5 h-0.5 bg-white mb-1" />
          <span className="block w-5 h-0.5 bg-white mb-1" />
          <span className="block w-5 h-0.5 bg-white" />
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-3 space-y-1 bg-slate-900/90">
          {links.map(l => <a key={l} href="#" className="block px-2 py-2 text-slate-200 text-sm rounded hover:bg-white/10">{l}</a>)}
        </div>
      )}
    </nav>
  )
}