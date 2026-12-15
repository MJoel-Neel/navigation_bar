import { Monitor, Moon, Sun, Palette, Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTheme } from './ThemeProvider'
import { cn } from '@/lib/utils'

const THEMES = [
  { id: 'claude', label: 'Claude', hint: 'Parchemin & terre cuite (clair/sombre)' },
  { id: 'doom-64', label: 'Doom 64', hint: 'Rouges & gris acier (sombre uniquement)' },
]

export default function ThemeSwitcher() {
  const { theme, setTheme, mode, setMode, isDoom } = useTheme()

  return (
    <DropdownMenu>
      {/* Trigger Base UI natif : pas de render, className direct */}
      <DropdownMenuTrigger
        className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }))}
        aria-label="Changer de thème"
        title="Thème et mode"
      >
        <Palette className="h-4 w-4" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Thème</DropdownMenuLabel>
          {THEMES.map(t => (
            <DropdownMenuItem
              key={t.id}
              onClick={() => setTheme(t.id)}
              className="flex items-start justify-between gap-2"
            >
              <span className="flex flex-col">
                <span className="text-sm font-medium">{t.label}</span>
                <span className="text-xs text-muted-foreground">{t.hint}</span>
              </span>
              {theme === t.id && <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLabel>Mode</DropdownMenuLabel>
          {isDoom ? (
            <div className="px-2 py-2 text-xs text-muted-foreground">
              Doom 64 est toujours sombre.
            </div>
          ) : (
            <>
              <DropdownMenuItem onClick={() => setMode('light')}>
                <Sun className="mr-2 h-4 w-4" /> Clair
                {mode === 'light' && <Check className="ml-auto h-4 w-4 text-primary" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setMode('dark')}>
                <Moon className="mr-2 h-4 w-4" /> Sombre
                {mode === 'dark' && <Check className="ml-auto h-4 w-4 text-primary" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setMode('system')}>
                <Monitor className="mr-2 h-4 w-4" /> Système
                {mode === 'system' && <Check className="ml-auto h-4 w-4 text-primary" />}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}