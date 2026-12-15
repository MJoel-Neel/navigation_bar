import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/explore', label: 'Explorer' },
  { to: '/categories', label: 'Catégories' },
  { to: '/favorites', label: 'Favoris' },
  { to: '/about', label: 'À propos' },
]

export default function Layout({ children }) {
  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-block w-6 h-6 rounded bg-slate-900" aria-hidden="true" />
            NavKit
          </Link>
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigation principale">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/explore" className="md:hidden px-3 py-2 rounded-lg bg-slate-900 text-white text-sm">Explorer</Link>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">{children}</main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        NavKit — composants de navigation React · Usage démonstratif
      </footer>
    </div>
  )
}