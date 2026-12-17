import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Globe } from 'lucide-react'

const locales = [
  { code: 'fr-FR', lang: 'Français', region: 'France', currency: 'EUR €', flag: '🇫🇷' },
  { code: 'en-US', lang: 'English', region: 'United States', currency: 'USD $', flag: '🇺🇸' },
  { code: 'en-GB', lang: 'English', region: 'United Kingdom', currency: 'GBP £', flag: '🇬🇧' },
  { code: 'de-DE', lang: 'Deutsch', region: 'Deutschland', currency: 'EUR €', flag: '🇩🇪' },
  { code: 'ja-JP', lang: '日本語', region: '日本', currency: 'JPY ¥', flag: '🇯🇵' },
]

export default function NavigationWithLanguageSelector() {
  const [open, setOpen] = useState(false)
  const [locale, setLocale] = useState('fr-FR')
  const ref = useRef(null)
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && setOpen(false)
    const onClick = e => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick) }
  }, [])
  const current = locales.find(l => l.code === locale)
  return (
    <nav aria-label="Navigation avec sélecteur de langue" className="@container relative z-20 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-primary" aria-hidden="true" /> LocaleNav
        </a>
        <ul className="hidden items-center gap-0.5 @lg:flex">
          {['Accueil', 'Produits', 'Tarifs', 'Support'].map(l => (
            <li key={l}><a href="#" className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <div className="relative" ref={ref}>
          <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-sm hover:bg-muted">
            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="hidden sm:inline">{current.flag} {current.lang}</span>
            <span className="sm:hidden">{current.code.split('-')[0].toUpperCase()}</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
          {open && (
            <ul role="listbox" className="absolute right-0 top-full z-50 mt-1 w-72 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-2xl">
              <li className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Langue et région</li>
              {locales.map(l => (
                <li key={l.code}>
                  <button type="button" role="option" aria-selected={locale === l.code} onClick={() => { setLocale(l.code); setOpen(false) }}
                    className={`flex w-full items-center gap-3 rounded-md px-2 py-2 text-left ${locale === l.code ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                    <span className="text-lg" aria-hidden="true">{l.flag}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{l.lang} — {l.region}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">{l.code} · {l.currency}</span>
                    </span>
                    {locale === l.code && <Check className="h-4 w-4 text-primary" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </nav>
  )
}