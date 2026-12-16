import { useEffect, useId, useRef, useState } from 'react'
import { Check, Globe, Menu, X } from 'lucide-react'

const languages = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
]

export default function LanguageSwitcherNavbar() {
  const [open, setOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [lang, setLang] = useState('fr')
  const menuId = useId()
  const langRef = useRef(null)

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') { setOpen(false); setLangOpen(false) } }
    function onClick(e) { if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])

  const current = languages.find(l => l.code === lang)

  return (
    <nav className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground" aria-label="Navigation avec sélecteur de langue">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> Lingua
        </a>

        <nav aria-label="Navigation principale" className="hidden @lg:flex">
          <ul className="flex items-center gap-1">
            {['Accueil', 'Produits', 'Tarifs', 'Blog'].map(l => (
              <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative" ref={langRef}>
            <button type="button" aria-label="Changer de langue" aria-haspopup="listbox" aria-expanded={langOpen} onClick={() => setLangOpen(o => !o)} className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-sm font-medium hover:bg-muted">
              <Globe className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="hidden sm:inline">{current.flag} {current.label}</span>
              <span className="sm:hidden">{current.code.toUpperCase()}</span>
            </button>

            {langOpen && (
              <ul role="listbox" className="absolute right-0 top-full z-40 mt-1 w-48 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                {languages.map(l => (
                  <li key={l.code}>
                    <button type="button" role="option" aria-selected={lang === l.code} onClick={() => { setLang(l.code); setLangOpen(false) }} className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${lang === l.code ? 'bg-primary/10 font-medium text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                      <span className="text-base" aria-hidden="true">{l.flag}</span>
                      <span className="flex-1">{l.label}</span>
                      {lang === l.code && <Check className="h-3.5 w-3.5" />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(o => !o)} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted @lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-0 top-full z-40 max-h-[70vh] overflow-y-auto border-b border-border bg-popover p-3 text-popover-foreground shadow-xl @lg:hidden">
          <ul className="space-y-1">
            {['Accueil', 'Produits', 'Tarifs', 'Blog'].map(l => (
              <li key={l}><a href="#" onClick={() => setOpen(false)} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}