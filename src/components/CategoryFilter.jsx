export function CategoryFilter({ activeCategory, categories, onChange }) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1 lg:justify-end"
      id="categories"
    >
      {categories.map((category) => {
        const isActive = category === activeCategory

        return (
          <button
            className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
              isActive
                ? 'border-zinc-950 bg-zinc-950 text-white shadow-sm'
                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
            }`}
            key={category}
            onClick={() => onChange(category)}
            type="button"
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
