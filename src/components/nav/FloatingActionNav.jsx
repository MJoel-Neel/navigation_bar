import { useState } from 'react'

const actions = [
  { label: 'Nouveau', icon: '+' },
  { label: 'Partager', icon: '↗' },
  { label: 'Aide', icon: '?' },
]

export default function FloatingActionNav() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-2 z-20">
      {open && (
        <ul className="flex flex-col items-end gap-2">
          {actions.map(a => (
            <li key={a.label}>
              <button type="button" className="flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-[#1f0e14] border border-rose-500/30 text-sm text-rose-100 shadow-lg">
                <span aria-hidden="true">{a.icon}</span> {a.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Fermer les actions' : 'Ouvrir les actions'}
        onClick={() => setOpen(o => !o)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-500 to-rose-700 text-white text-2xl shadow-xl shadow-rose-950/50"
      >
        {open ? '×' : '+'}
      </button>
    </div>
  )
}