import { useState } from 'react'

export default function SearchFirstHeader() {
  const [q, setQ] = useState('')
  return (
    <header className="bg-white border-b border-slate-200" aria-label="En-tête de recherche">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
        <a href="#" className="font-semibold text-slate-900 shrink-0">Brand</a>
        <form role="search" onSubmit={e => e.preventDefault()} className="flex-1 max-w-xl">
          <label htmlFor="sf-search" className="sr-only">Rechercher</label>
          <input id="sf-search" value={q} onChange={e => setQ(e.target.value)} type="search"
            placeholder="Rechercher un composant, une page..."
            className="w-full h-10 px-4 rounded-lg bg-slate-100 text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-cyan-500 outline-none" />
        </form>
        <nav aria-label="Actions" className="hidden md:flex items-center gap-2">
          <a href="#" className="text-sm text-slate-600 hover:text-slate-900 px-3 py-2">Connexion</a>
          <a href="#" className="text-sm bg-slate-900 text-white px-3 py-2 rounded-lg">Inscription</a>
        </nav>
      </div>
    </header>
  )
}