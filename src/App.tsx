import React, { useState, useMemo } from 'react'
import RecipeCard from './components/RecipeCard'
import RecipeModal from './components/RecipeModal'
import type { Recipe } from './types'
import { fetchRecipes } from './api'

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('')
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<Recipe | null>(null)
  const [vegetarianOnly, setVegetarianOnly] = useState(false)
  const [maxTime, setMaxTime] = useState<number | null>(null)

  const filtered = useMemo(() => {
    let list = recipes
    if (vegetarianOnly) {
      list = list.filter(r => r.vegetarian)
    }
    // maxTime filtering if available
    if (maxTime) {
      list = list.filter(r => (r.readyInMin ?? 0) <= maxTime)
    }
    return list
  }, [recipes, vegetarianOnly, maxTime])

  const search = async () => {
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchRecipes(query)
      setRecipes(data)
    } catch (e) {
      setError('Failed to fetch recipes.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 ">
      <header className="p-4 bg-white sticky top-0 z-10 shadow-sms">
        <div className="text-center">
          <h1 className="text-xl font-semibold">Recipe Finder</h1>
          <span className="text-sm text-gray-500">A simple recipe finder using a public API. No auth required. (Public API, simple filters)</span>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="md:col-span-2 md:order-1">
          <div className="bg-white rounded-lg shadow-sm rounded px-4 py-8 mb-5">
            <div className="flex items-center gap-2">
              <input
                className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring"
                placeholder="Search recipes..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') search() }}
              />
              <button
                className="bg-gray-800 text-white px-4 py-2 rounded"
                onClick={search}
              >
                Search
              </button>
            </div>
            <div className="mt-6 flex items-center gap-4 flex-wrap">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={vegetarianOnly}
                onChange={e => setVegetarianOnly(e.target.checked)}
              />
              Vegetarian only
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">Max time (min):</span>
              <input
                type="number"
                min={0}
                placeholder="e.g., 30"
                className="border rounded w-20 px-2 py-1"
                value={maxTime ?? ''}
                onChange={e => setMaxTime(e.target.value ? Number(e.target.value) : null)}
              />
            </div>
            <span className="ml-auto text-sm text-gray-500">
              Results: {filtered.length}
            </span>
          </div>
          </div>


          {loading && <p className="text-center text-sm text-gray-500 mb-4">Loading...</p>}
          {error && <p className="text-center text-sm text-red-600 mb-4">{error}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-5">
            {filtered.map(r => (
              <RecipeCard key={r.id} recipe={r} onOpen={() => setSelected(r)} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="text-lg font-semibold mb-2">Inline Details</h3>
          <p className="text-sm text-gray-700">
            Click a recipe card to open details in a modal.
          </p>
        </div>
      </section>

      <footer className="p-4 text-center text-sm text-gray-500">
        Tailwind + Vite starter
      </footer>

      {selected && (
        <RecipeModal recipe={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}

export default App
