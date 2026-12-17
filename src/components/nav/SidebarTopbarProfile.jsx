import { useEffect, useRef, useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ChevronDown, FolderKanban, Home, LogOut, Settings, User, Users } from 'lucide-react'

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function SidebarTopbarProfile({ children }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setProfileOpen(false)
    const onClick = e => ref.current && !ref.current.contains(e.target) && setProfileOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card @lg:flex">
        <div className="flex h-14 items-center gap-2 border-b border-border px-4 text-sm font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true"/>Workspace
        </div>
        <ul className="space-y-1 p-2">
          {navItems.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button
                  type="button"
                  aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                    i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" /> {it.label}
                </button>
              </li>
            )
          })}
        </ul>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <span className="text-sm font-semibold">Tableau de bord</span>
          <div className="relative" ref={ref}>
            <button
              type="button"
              aria-label="Menu du profil"
              aria-expanded={profileOpen}
              onClick={() => setProfileOpen(o => !o)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background p-1 pr-2.5 hover:bg-muted"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">JD</span>
              <span className="hidden text-sm font-medium sm:inline">Julien D.</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full z-40 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <div className="border-b border-border px-3 py-2">
                  <div className="text-sm font-semibold">Julien D.</div>
                  <div className="text-xs text-muted-foreground">julien@example.com</div>
                </div>
                <ul className="py-1">
                  <li><a href="#" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><User className="h-3.5 w-3.5"/>Profil</a></li>
                  <li><a href="#" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"><Settings className="h-3.5 w-3.5"/>Préférences</a></li>
                </ul>
                <div className="border-t border-border pt-1">
                  <a href="#" onClick={() => setProfileOpen(false)} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10"><LogOut className="h-3.5 w-3.5"/>Se déconnecter</a>
                </div>
              </div>
            )}
          </div>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}