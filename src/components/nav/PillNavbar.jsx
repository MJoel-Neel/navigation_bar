import { useState } from 'react'

const links = ['Home', 'Docs', 'Pricing', 'Blog']

export default function PillNavbar() {
  const [active, setActive] = useState('Home')
  return (
    <nav aria-label="Navigation principale" className="px-4 py-3">
      <div className="mx-auto max-w-2xl bg-slate-900 text-white rounded-full shadow-lg px-2 py-2 flex items-center justify-between">
        <span className="px-3 text-sm font-semibold">Brand</span>
        <ul className="hidden sm:flex items-center gap-1">
          {links.map(l => (
            <li key={l}>
              <button type="button" onClick={() => setActive(l)}
                className={`px-3 py-1.5 rounded-full text-sm ${active === l ? 'bg-white text-slate-900' : 'text-slate-300 hover:text-white'}`}>
                {l}
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="sm:hidden px-3 py-1.5 rounded-full bg-white text-slate-900 text-sm">Menu</button>
      </div>
    </nav>
  )
}