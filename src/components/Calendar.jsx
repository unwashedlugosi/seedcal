import { useMemo } from 'react'
import { CATEGORIES } from '../data/plantData'
import { getPlantDates } from '../utils/dates'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const ACTION_STYLES = {
  indoor: { bg: 'bg-violet-100', border: 'border-violet-300', dot: 'bg-violet-500', label: 'Start indoors' },
  transplant: { bg: 'bg-blue-100', border: 'border-blue-300', dot: 'bg-blue-500', label: 'Transplant' },
  directSow: { bg: 'bg-amber-100', border: 'border-amber-300', dot: 'bg-amber-600', label: 'Direct sow' },
}

export default function Calendar({ plants, frostData }) {
  const currentMonth = new Date().getMonth()

  const schedule = useMemo(() => {
    const monthBuckets = Array.from({ length: 12 }, () => [])

    plants.forEach(plant => {
      const dates = getPlantDates(plant, frostData)
      dates.forEach(({ action, date }) => {
        const month = date.getMonth()
        monthBuckets[month].push({
          plant,
          action,
          date,
        })
      })
    })

    // Sort each month's items by date
    monthBuckets.forEach(bucket => {
      bucket.sort((a, b) => a.date - b.date)
    })

    return monthBuckets
  }, [plants, frostData])

  const frostSpringMonth = frostData.lastSpringFrost.getMonth()
  const frostFallMonth = frostData.firstFallFrost.getMonth()

  return (
    <div>
      <h2
        className="text-xl mb-4 text-stone-700"
        style={{ fontFamily: "'DM Serif Display', serif" }}
      >
        Your Planting Calendar
      </h2>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mb-4">
        {Object.entries(ACTION_STYLES).map(([key, style]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs text-stone-600">
            <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
            {style.label}
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-xs text-stone-600">
          <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
          Frost line
        </div>
      </div>

      <div className="space-y-2">
        {MONTHS.map((monthName, i) => {
          const items = schedule[i]
          const isSpringFrost = i === frostSpringMonth
          const isFallFrost = i === frostFallMonth
          const isCurrent = i === currentMonth

          return (
            <div
              key={i}
              className={`rounded-xl border overflow-hidden transition-all ${
                isCurrent
                  ? 'border-amber-400 bg-white shadow-md'
                  : 'border-stone-200 bg-white'
              }`}
            >
              <div className={`flex items-center gap-2 px-4 py-2 ${
                isCurrent ? 'bg-amber-100/50' : 'bg-stone-50'
              }`}>
                <span className="font-semibold text-sm text-stone-700 w-8">{monthName}</span>
                {isCurrent && (
                  <span className="text-[10px] uppercase tracking-wider font-bold text-amber-600 bg-amber-200 px-1.5 py-0.5 rounded">Now</span>
                )}
                {isSpringFrost && (
                  <span className="text-[10px] uppercase tracking-wider font-bold text-stone-500 bg-stone-200 px-1.5 py-0.5 rounded">≈ Last frost</span>
                )}
                {isFallFrost && (
                  <span className="text-[10px] uppercase tracking-wider font-bold text-stone-500 bg-stone-200 px-1.5 py-0.5 rounded">≈ First frost</span>
                )}
                {items.length === 0 && (
                  <span className="text-xs text-stone-400 ml-auto">Nothing to plant</span>
                )}
              </div>

              {items.length > 0 && (
                <div className="px-4 py-2 flex flex-wrap gap-1.5">
                  {items.map((item, j) => {
                    const style = ACTION_STYLES[item.action]
                    return (
                      <span
                        key={j}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border ${style.bg} ${style.border} text-stone-700`}
                        title={`${style.label}: ${item.plant.name} — ${item.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                        {item.plant.emoji} {item.plant.name}
                      </span>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
