import { useState } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Building2, ChevronDown, FolderKanban, Globe, Home, Settings, Users } from 'lucide-react'

const tenants = [
  { id: 'fr', name: 'Acme France', region: 'eu-west', plan: 'Enterprise', initials: 'FR' },
  { id: 'us', name: 'Acme USA', region: 'us-east', plan: 'Pro', initials: 'US' },
  { id: 'uk', name: 'Acme UK', region: 'eu-west', plan: 'Pro', initials: 'UK' },
]

const navItems = [
  { label: 'Accueil', icon: Home },
  { label: 'Projets', icon: FolderKanban },
  { label: 'Équipe', icon: Users },
  { label: 'Paramètres', icon: Settings },
]

export default function MultiTenantNavigation({ children }) {
  const [tenant, setTenant] = useState('fr')
  const [open, setOpen] = useState(false)
  const current = tenants.find(t => t.id === tenant)
  return (
    <div className="flex h-full w-full overflow-hidden bg-background text-foreground">
      <aside className="flex w-14 shrink-0 flex-col border-r border-border bg-card @lg:w-56">
        <div className="relative border-b border-border p-2">
          <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-muted">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[10px] font-bold text-primary-foreground">{current.initials}</span>
            <span className="hidden min-w-0 flex-1 text-left @lg:block">
              <span className="block truncate text-sm font-medium">{current.name}</span>
              <span className="block text-[10px] text-muted-foreground">{current.region}</span>
            </span>
            <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground @lg:block" />
          </button>
          {open && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
              <ul className="absolute left-2 top-full z-40 mt-1 w-64 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl">
                <li className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Tenants</li>
                {tenants.map(t => (
                  <li key={t.id}>
                    <button type="button" onClick={() => { setTenant(t.id); setOpen(false) }}
                      className={`flex w-full items-start gap-2 rounded-md px-2 py-2 text-left ${tenant === t.id ? 'bg-primary/10' : 'hover:bg-muted'}`}>
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-[10px] font-bold text-foreground">{t.initials}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">{t.name}</span>
                        <span className="block truncate text-[10px] text-muted-foreground">{t.region} · {t.plan}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <ul className="space-y-1 p-2">
          {navItems.map((it, i) => {
            const Icon = it.icon
            return (
              <li key={it.label}>
                <button type="button" title={it.label} aria-current={i === 0 ? 'page' : undefined}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm @lg:justify-start ${i === 0 ? 'bg-primary/15 font-medium text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden truncate @lg:inline">{it.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="mt-auto border-t border-border p-3">
          <div className="hidden items-center gap-1.5 text-[11px] text-muted-foreground @lg:flex">
            <Globe className="h-3 w-3" /> {current.region}
          </div>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="flex items-center gap-2 text-sm">
            <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="font-medium">{current.name}</span>
          </div>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">{current.plan}</span>
        </header>
        <ScrollArea className="min-h-0 flex-1"><div>{children}</div></ScrollArea>
      </div>
    </div>
  )
}