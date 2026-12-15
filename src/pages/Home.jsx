import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { components } from '../data/components.js'
import ComponentCard from '../components/ComponentCard.jsx'

const categories = [
  'Navbar', 'Header', 'Sidebar', 'Navigation Menu', 'Dropdown Menu',
  'Mega Menu', 'Mobile Navigation', 'Dashboard Navigation', 'SaaS Navigation',
  'E-commerce Navigation', 'Tab Navigation', 'Breadcrumb', 'Floating Navigation',
  'Full-screen Navigation', 'Advanced Navigation'
]

export default function Home() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const latest = [...components].sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || '')).slice(0, 6)
  const countByCat = components.reduce((acc, c) => { acc[c.category] = (acc[c.category] || 0) + 1; return acc }, {})

  return (
    <div className="space-y-14">
      <section className="relative rounded-3xl border border-line bg-surface hero-glow px-6 py-14 md:px-12 text-center overflow-hidden">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft border border-line-strong text-xs font-medium text-accent mb-4">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Bibliothèque React · Navigation web
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-main max-w-3xl mx-auto">
          Des navigations <span className="text-accent">vivantes</span>, prêtes à explorer.
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
          Navbars, headers, sidebars et menus interactifs. Prévisualisez réellement le composant, inspectez son code coloré et téléchargez-le en ZIP.
        </p>

        <form
          onSubmit={e => { e.preventDefault(); navigate(`/explore?q=${encodeURIComponent(q)}`) }}
          className="mt-7 max-w-xl mx-auto flex gap-2"
        >
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            type="search"
            placeholder="Rechercher : glass, sidebar, mega menu, mobile..."
            className="flex-1 h-11 px-4 rounded-xl bg-card border border-line text-sm text-main placeholder:text-subtle outline-none focus:border-accent"
          />
          <button type="submit" className="px-5 h-11 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors">
            Explorer
          </button>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
          <span className="px-3 py-1 rounded-full bg-card border border-line">{components.length} composants interactifs</span>
          <span className="px-3 py-1 rounded-full bg-card border border-line">3 thèmes rouge & braise</span>
          <span className="px-3 py-1 rounded-full bg-card border border-line">Code & ZIP inclus</span>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-2xl font-semibold text-main">Catégories</h2>
            <p className="text-sm text-muted-foreground">Parcourez par type de navigation</p>
          </div>
          <Link to="/categories" className="text-sm font-medium text-accent hover:underline">Toutes les catégories →</Link>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {categories.map(cat => (
            <li key={cat}>
              <Link
                to={`/explore?category=${encodeURIComponent(cat)}`}
                className="block p-3.5 rounded-xl border border-line bg-card hover:border-line-strong card-hover"
              >
                <div className="font-medium text-main text-sm">{cat}</div>
                <div className="text-xs text-subtle mt-1">{countByCat[cat] || 0} modèle(s)</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-semibold text-main">Derniers ajouts</h2>
          <Link to="/explore" className="text-sm text-accent font-medium hover:underline">Tout voir →</Link>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {latest.map(c => <li key={c.id}><ComponentCard component={c} /></li>)}
        </ul>
      </section>
    </div>
  )
}