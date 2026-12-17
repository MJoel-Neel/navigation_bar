import { useState } from 'react'
import { Bookmark, Calculator, Calendar, Camera, Folder, Home, Mail, Music, Settings } from 'lucide-react'

const items = [
  { label: 'Finder', icon: Folder, color: 'bg-blue-500' },
  { label: 'Accueil', icon: Home, color: 'bg-sky-500' },
  { label: 'Mail', icon: Mail, color: 'bg-indigo-500' },
  { label: 'Calendrier', icon: Calendar, color: 'bg-rose-500' },
  { label: 'Notes', icon: Bookmark, color: 'bg-amber-500' },
  { label: 'Photos', icon: Camera, color: 'bg-emerald-500' },
  { label: 'Musique', icon: Music, color: 'bg-pink-500' },
  { label: 'Calculatrice', icon: Calculator, color: 'bg-zinc-600' },
  { label: 'Réglages', icon: Settings, color: 'bg-zinc-500' },
]

export default function DockStyleNavigation() {
  const [hovered, setHovered] = useState(null)
  return (
    <nav aria-label="Dock" className="@container w-full px-4 pb-4">
      <div className="mx-auto inline-flex items-end gap-2 rounded-2xl border border-border bg-card/70 px-3 py-2 text-card-foreground shadow-2xl backdrop-blur-xl">
        {items.map(it => {
          const Icon = it.icon
          const isHovered = hovered === it.label
          return (
            <button key={it.label} type="button" title={it.label} aria-label={it.label}
              onMouseEnter={() => setHovered(it.label)} onMouseLeave={() => setHovered(null)}
              className={`relative flex flex-col items-center transition-all duration-200 ${isHovered ? '-translate-y-2' : ''}`}>
              <span className={`flex items-center justify-center rounded-xl text-white shadow-md transition-all duration-200 ${it.color} ${isHovered ? 'h-14 w-14' : 'h-11 w-11'}`}>
                <Icon className={`${isHovered ? 'h-7 w-7' : 'h-5 w-5'}`} />
              </span>
              {isHovered && (
                <span className="absolute -bottom-6 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-0.5 text-[10px] text-popover-foreground shadow-md">
                  {it.label}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}