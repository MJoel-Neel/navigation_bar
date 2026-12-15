import { useState } from 'react'

export default function SearchFirstHeader() {
  const [q, setQ] = useState('')
  return (
    <header className="bg-[#190b10] border-b border-rose-900/40 text-rose-50" aria-label="En-tête de recherche">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
        <a href="#" className="font-semibold shrink-0">Brand</a>
        <form role="search" onSubmit={e => e.preventDefault()} className="flex-1 max-w-xl">
          <label htmlFor="sf-search" className="sr-only">Rechercher</label>
          <input
            id="sf-search"
            value={q}
            onChange={e => setQ(e.target.value)}
            type="search"
            placeholder="Rechercher un composant, une page..."
            className="w-full h-10 px-4 rounded-lg bg-[#26121a] border border-rose-500/25 text-sm text-white placeholder-rose-300/40 outline-none focus:border-rose-400"
          />
        </form>
        <nav aria-label="Actions" className="hidden md:flex items-center gap-2">
          <a href="#" className="text-sm text-rose-200/80 hover:text-white px-3 py-2">Connexion</a>
          <a href="#" className="text-sm bg-rose-600 hover:bg-rose-500 text-white px-3.5 py-2 rounded-lg font-medium">Inscription</a>
        </nav>
      </div>
    </header>
  )
}