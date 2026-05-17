import { useMemo, useState } from 'react'
import { CategoryFilter } from './components/CategoryFilter.jsx'
import { Hero } from './components/Hero.jsx'
import { Navbar } from './components/Navbar.jsx'
import { SearchBar } from './components/SearchBar.jsx'
import { ToolGrid } from './components/ToolGrid.jsx'
import { tools } from './data/tools.js'
import { useFavorites } from './hooks/useFavorites.js'

function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('全部')
  const { favorites, toggleFavorite } = useFavorites()

  const categories = useMemo(
    () => ['全部', ...Array.from(new Set(tools.map((tool) => tool.category)))],
    [],
  )

  const filteredTools = useMemo(() => {
    const keyword = query.trim().toLowerCase()

    return tools.filter((tool) => {
      const matchesCategory =
        activeCategory === '全部' || tool.category === activeCategory
      const searchableText = [
        tool.name,
        tool.description,
        tool.category,
        ...tool.tags,
      ]
        .join(' ')
        .toLowerCase()

      return matchesCategory && (!keyword || searchableText.includes(keyword))
    })
  }, [activeCategory, query])

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-zinc-950">
      <Navbar favoriteCount={favorites.length} />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
        <Hero />

        <section className="rounded-[2rem] border border-zinc-200/80 bg-white/90 p-4 shadow-[0_24px_80px_rgba(24,24,27,0.08)] backdrop-blur sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SearchBar value={query} onChange={setQuery} />
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
          </div>
        </section>

        <ToolGrid
          favorites={favorites}
          tools={filteredTools}
          onToggleFavorite={toggleFavorite}
        />
      </section>
    </main>
  )
}

export default App
