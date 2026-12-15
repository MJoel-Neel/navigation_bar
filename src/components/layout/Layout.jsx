import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, LayoutGrid } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import NavKitLogo from '../NavKitLogo.jsx'
import ThemeSwitcher from '../ThemeSwitcher.jsx'
import { GithubIcon, LinkedinIcon } from '../BrandIcons.jsx'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/explore', label: 'Explorer' },
  { to: '/categories', label: 'Catégories' },
  { to: '/favorites', label: 'Favoris' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'À propos' },
]

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4">
          <Link to="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
            <NavKitLogo className="h-7 w-7" />
            <span>
              Nav<span className="text-primary">Kit</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <ThemeSwitcher />

            {/* Catalogue visible à partir de lg pour laisser de la place à 6 liens en md */}
            <Link
              to="/explore"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'hidden lg:inline-flex'
              )}
            >
              <LayoutGrid className="mr-1.5 h-3.5 w-3.5" />
              Catalogue
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'icon' }),
                  'md:hidden'
                )}
                aria-label="Ouvrir le menu"
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="left" className="w-72 bg-card text-card-foreground">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <NavKitLogo className="h-6 w-6" /> NavKit
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-1" aria-label="Navigation mobile">
                  {links.map(l => (
                    <NavLink
                      key={l.to}
                      to={l.to}
                      end={l.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'rounded-md px-3 py-2 text-sm font-medium',
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        )
                      }
                    >
                      {l.label}
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-6 sm:px-4 sm:py-8">
        {children}
      </main>

      <footer className="mt-10 border-t border-border py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <NavKitLogo className="h-4 w-4" />
            <span>NavKit — Composants de navigation React</span>
          </div>

          <div className="flex items-center gap-1">
            <a
              href="https://github.com/MJoel-Neel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/joel-allohan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}