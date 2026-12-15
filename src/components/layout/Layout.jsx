import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import NavKitLogo from '../NavKitLogo.jsx'
import ThemeSwitcher from '../ThemeSwitcher.jsx'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/explore', label: 'Explorer' },
  { to: '/categories', label: 'Catégories' },
  { to: '/favorites', label: 'Favoris' },
  { to: '/about', label: 'À propos' },
]

export default function Layout({ children }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-svh flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-4">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <NavKitLogo className="h-7 w-7" />
            <span>
              Nav<span className="text-primary">Kit</span>
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Navigation principale"
          >
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeSwitcher />

            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              render={<Link to="/explore" />}
            >
              <LayoutGrid className="mr-1.5 h-3.5 w-3.5" />
              Catalogue
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Ouvrir le menu"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                }
              />
              <SheetContent side="left" className="w-72">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <NavKitLogo className="h-6 w-6" /> NavKit
                  </SheetTitle>
                </SheetHeader>
                <nav
                  className="mt-6 flex flex-col gap-1"
                  aria-label="Navigation mobile"
                >
                  {links.map(l => (
                    <NavLink
                      key={l.to}
                      to={l.to}
                      end={l.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `rounded-md px-3 py-2 text-sm font-medium ${
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                        }`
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

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8">
        {children}
      </main>

      <footer className="border-t py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <NavKitLogo className="h-4 w-4" />
            <span>NavKit — Composants de navigation React</span>
          </div>
          <span>shadcn/ui · Tailwind v4 · tweakcn</span>
        </div>
      </footer>
    </div>
  )
}