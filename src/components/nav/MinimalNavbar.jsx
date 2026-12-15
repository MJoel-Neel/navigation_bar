import { useState } from 'react'

const links = [
  { label: 'Accueil', href: '#' },
  { label: 'Produits', href: '#' },
  { label: 'Tarifs', href: '#' },
  { label: 'Contact', href: '#' },
]

export default function MinimalNavbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-[#1b0d12] border-b border-rose-900/40 text-rose-50" aria-label="Navigation principale">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-semibold">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center text-xs">N</span>
          Brand
        </a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="text-rose-200/80 hover:text-white text-sm font-medium transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
          className="md:hidden p-2 rounded-lg border border-rose-900/50"
        >
          <span className="block w-5 h-0.5 bg-rose-100 mb-1" />
          <span className="block w-5 h-0.5 bg-rose-100 mb-1" />
          <span className="block w-5 h-0.5 bg-rose-100" />
        </button>
      </div>
      {open && (
        <ul className="md:hidden border-t border-rose-900/40 px-4 py-2 space-y-1 bg-[#160a0e]">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="block px-2 py-2 rounded text-rose-200 hover:bg-rose-500/10 text-sm">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}