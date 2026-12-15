import { useEffect, useId, useState } from 'react'
import { AppWindow, Bell, Menu, Search, X } from 'lucide-react'

const tabs = ['Accueil', 'Produits', 'Activité', 'Rapports']

export default function MaterialNavbar() {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Accueil')
  const menuId = useId()

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className="@container relative z-20 w-full bg-primary text-primary-foreground shadow-md"
      aria-label="En-tête d’application"
    >
      {/* Top app bar */}
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen(o => !o)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-primary-foreground/15 @md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <a href="#" className="flex items-center gap-2 font-medium tracking-wide">
          <AppWindow className="h-5 w-5" />
          Surface
        </a>

        <div className="ml-auto flex items-center gap-0.5">
          <button
            type="button"
            aria-label="Rechercher"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-primary-foreground/15"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-primary-foreground/15"
          >
            <Bell className="h-4 w-4" />
          </button>
          <span
            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20 text-xs font-semibold"
            aria-label="Profil de Julien"
          >
            JA
          </span>
        </div>
      </div>

      {/* Barre d'onglets desktop */}
      <nav aria-label="Onglets" className="hidden border-t border-primary-foreground/15 @md:block">
        <ul className="mx-auto flex max-w-6xl gap-1 px-4">
          {tabs.map(t => (
            <li key={t}>
              <button
                type="button"
                onClick={() => setActiveTab(t)}
                aria-current={activeTab === t ? 'page' : undefined}
                className={`-mb-px border-b-2 px-4 py-3 text-sm uppercase tracking-wide transition-colors ${
                  activeTab === t
                    ? 'border-primary-foreground font-medium text-primary-foreground'
                    : 'border-transparent text-primary-foreground/70 hover:text-primary-foreground'
                }`}
              >
                {t}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto rounded-b-2xl bg-primary p-3 shadow-xl @md:hidden"
        >
          <ul className="space-y-1">
            {tabs.map(t => (
              <li key={t}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab(t)
                    setOpen(false)
                  }}
                  aria-current={activeTab === t ? 'page' : undefined}
                  className={`block w-full rounded-md px-3 py-2 text-left text-sm uppercase tracking-wide ${
                    activeTab === t
                      ? 'bg-primary-foreground/15 font-medium'
                      : 'text-primary-foreground/80 hover:bg-primary-foreground/10'
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}