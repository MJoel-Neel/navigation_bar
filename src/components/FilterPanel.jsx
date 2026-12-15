export default function FilterPanel({ groups, filters, onToggle, onClear }) {
  const hasAny = Object.values(filters).some(v => v.length)
  return (
    <aside className="space-y-4" aria-label="Filtres">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-900">Filtres</h2>
        {hasAny && <button type="button" onClick={onClear} className="text-xs text-cyan-700 hover:underline">Tout effacer</button>}
      </div>
      {groups.map(g => (
        <fieldset key={g.name} className="border border-slate-200 rounded-xl p-3 bg-white">
          <legend className="text-xs uppercase tracking-wide text-slate-500 px-1">{g.label}</legend>
          <ul className="space-y-1.5 mt-1">
            {g.options.map(o => (
              <li key={o}>
                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" checked={filters[g.name].includes(o)} onChange={() => onToggle(g.name, o)} className="rounded border-slate-300" />
                  {o}
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
    </aside>
  )
}