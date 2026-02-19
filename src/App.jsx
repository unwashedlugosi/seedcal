import { useState, useMemo } from 'react'
import { getFrostDates } from './data/frostData'
import { PLANTS, CATEGORIES } from './data/plantData'
import Calendar from './components/Calendar'
import ZipEntry from './components/ZipEntry'
import Header from './components/Header'
import Footer from './components/Footer'
import PlantList from './components/PlantList'
import Suggestions from './components/Suggestions'

function App() {
  const [zip, setZip] = useState('')
  const [frostData, setFrostData] = useState(null)
  const [selectedCategories, setSelectedCategories] = useState(
    new Set(['vegetable', 'herb', 'flower'])
  )
  const [error, setError] = useState('')

  const handleZipSubmit = (zipCode) => {
    setError('')
    const data = getFrostDates(zipCode)
    if (!data) {
      setError("Sorry, we couldn't find frost data for that zip code. Try another nearby zip.")
      setFrostData(null)
      return
    }
    setZip(zipCode)
    setFrostData(data)
  }

  const handleReset = () => {
    setZip('')
    setFrostData(null)
    setError('')
  }

  const toggleCategory = (cat) => {
    setSelectedCategories(prev => {
      const next = new Set(prev)
      if (next.has(cat)) {
        if (next.size > 1) next.delete(cat)
      } else {
        next.add(cat)
      }
      return next
    })
  }

  const filteredPlants = useMemo(() => {
    return PLANTS.filter(p => selectedCategories.has(p.category))
  }, [selectedCategories])

  return (
    <div className="min-h-screen bg-amber-50 text-stone-800" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Header />

      <main className="max-w-4xl mx-auto px-4 pb-20">
        {!frostData ? (
          <div className="mt-8">
            <ZipEntry onSubmit={handleZipSubmit} error={error} />
          </div>
        ) : (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <p className="text-stone-500 text-sm">
                  Showing results for <span className="font-semibold text-stone-700">{zip}</span> · Zone <span className="font-semibold text-stone-700">{frostData.zone}</span>
                </p>
                <p className="text-stone-400 text-xs mt-0.5">
                  Last frost ~{frostData.lastSpringFrost.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} · First frost ~{frostData.firstFallFrost.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                </p>
              </div>
              <button
                onClick={handleReset}
                className="text-sm text-stone-400 hover:text-stone-600 transition-colors cursor-pointer underline decoration-stone-300"
              >
                Change zip code
              </button>
            </div>

            <div className="flex gap-2 mb-6">
              {Object.entries(CATEGORIES).map(([key, cat]) => (
                <button
                  key={key}
                  onClick={() => toggleCategory(key)}
                  className="px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer"
                  style={{
                    backgroundColor: selectedCategories.has(key) ? cat.color : 'transparent',
                    color: selectedCategories.has(key) ? 'white' : cat.color,
                    border: `2px solid ${cat.color}`,
                    opacity: selectedCategories.has(key) ? 1 : 0.6,
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <Calendar plants={filteredPlants} frostData={frostData} />
            <PlantList plants={filteredPlants} frostData={frostData} />
            <Suggestions zip={zip} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
