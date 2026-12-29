export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <div role="group" aria-label="Category" className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
      {['', ...categories].map((name) => {
        const active = value === name
        return (
          <button
            key={name || 'all'}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(name)}
            className={`min-h-11 rounded-lg border-[1.5px] px-3.5 text-left lg:border-transparent ${active ? 'border-brand bg-brand font-bold text-white' : 'border-line hover:bg-mint'}`}
          >
            {name || 'All items'}
          </button>
        )
      })}
    </div>
  )
}
