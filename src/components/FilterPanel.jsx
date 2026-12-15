import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'

export default function FilterPanel({ groups, filters, onToggle, onClear }) {
  const hasAny = Object.values(filters).some(v => v.length)

  return (
    <aside className="space-y-4" aria-label="Filtres">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Filtres</h2>
        {hasAny && (
          <Button variant="link" size="sm" className="h-auto p-0 text-xs" onClick={onClear}>
            Tout effacer
          </Button>
        )}
      </div>
      {groups.map(g => (
        <div key={g.name} className="space-y-2">
          <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{g.label}</h3>
          <ul className="space-y-2">
            {g.options.map(o => (
              <li key={o}>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <Checkbox
                    checked={filters[g.name].includes(o)}
                    onCheckedChange={() => onToggle(g.name, o)}
                  />
                  {o}
                </label>
              </li>
            ))}
          </ul>
          <Separator />
        </div>
      ))}
    </aside>
  )
}