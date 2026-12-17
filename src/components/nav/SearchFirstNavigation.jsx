import { useState } from 'react'
import { Search } from 'lucide-react'

const suggestions = ['Navbar', 'Header', 'Sidebar', 'Mega Menu', 'Mobile Navigation', 'Command Palette']

export default function SearchFirstNavigation() {
  const [q, setQ] = useState('')
  const [focused, setFocused] = useState(false)
  const filtered = suggestions.filter(s => s.toLowerCase().includes(q.toLowerCase()))
  return (
    <nav aria-label="Navigation avec recherche prioritaire" className="@container w-full bg-transparent px-4 py-6 text-white">
      <div className="mx-auto max-w-2xl">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60" />
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            type="search"
            placeholder="Que cherchez-vous aujourd'hui ?"
            aria-label="Rechercher"
            className="h-14 w-full rounded-2xl border border-white/30 bg-white/10 pl-12 pr-4 text-base text-white placeholder:text-white/60 backdrop-blur-xl outline-none focus:border-white/60"
          />
        </div>
        {focused && (
          <ul className="mt-2 rounded-2xl border border-white/20 bg-zinc-900/90 p-1.5 text-sm text-white/90 shadow-2xl backdrop-blur-xl">
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-white/60">Aucun résultat pour « {q} »</li>
            ) : (
              filtered.map(s => (
                <li key={s}>
                  <button type="button" className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-white/10">
                    <span className="text-white/40">↳</span> {s}
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </nav>
  )
}