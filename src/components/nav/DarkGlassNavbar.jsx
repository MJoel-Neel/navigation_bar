import { useState } from 'react'

const links = ['Accueil', 'Produits', 'Solutions', 'Tarifs']

export default function DarkGlassNavbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="sticky top-0 z-30 bg-[#190a10]/70 backdrop-blur-xl border-b border-rose-400/20 text-rose-50" aria-label="Navigation principale">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="font-semibold tracking-tight text-white">Brand<span className="text-rose-400">.</span></a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l}>
              <a href="#" className="text-rose-100/70 hover:text-white text-sm transition-colors">{l}</a>
            </li>
          ))}
        </ul>
        <a href="#" className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-rose-500 to-rose-600 text-white text-sm font-medium shadow-lg shadow-rose-900/40">
          Essayer
        </a>
        <button type="button" aria-label="Ouvrir le menu" aria-expanded={open} onClick={() => setOpen(o => !o)} className="md:hidden text-white p-2">
          <span className="block w-5 h-0.5 bg-white mb-1" />
          <span className="block w-5 h-0.5 bg-white mb-1" />
          <span className="block w-5 h-0.5 bg-white" />
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-3 space-y-1 bg-[#190a10]/95">
          {links.map(l => (
            <a key={l} href="#" className="block px-2 py-2 text-rose-100 text-sm rounded hover:bg-white/10">{l}</a>
          ))}
        </div>
      )}
    </nav>
  )
}