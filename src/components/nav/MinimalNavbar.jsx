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
    <nav className="bg-white border-b border-slate-200" aria-label="Navigation principale">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="font-semibold text-slate-900">Brand</a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="text-slate-600 hover:text-slate-900 text-sm font-medium">{l.label}</a>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Ouvrir le menu" aria-expanded={open} aria-controls="minimal-menu"
          onClick={() => setOpen(o => !o)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200">
          <span className="sr-only">Menu</span>
          <div className="space-y-1">
            <span className="block w-5 h-0.5 bg-slate-900" />
            <span className="block w-5 h-0.5 bg-slate-900" />
            <span className="block w-5 h-0.5 bg-slate-900" />
          </div>
        </button>
      </div>
      {open && (
        <ul id="minimal-menu" className="md:hidden border-t border-slate-200 px-4 py-2 space-y-1 bg-white">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} className="block px-2 py-2 rounded text-slate-700 hover:bg-slate-100 text-sm">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}