import { useMemo } from 'react'
import { CATEGORIES } from '../data/plantData'
import { getPlantDates } from '../utils/dates'

const ACTION_LABELS = {
  indoor: 'Start indoors',
  transplant: 'Transplant',
  directSow: 'Direct sow',
}

const ACTION_COLORS = {
  indoor: 'text-violet-600',
  transplant: 'text-blue-600',
  directSow: 'text-amber-700',
}

export default function PlantList({ plants, frostData }) {
  const plantSchedules = useMemo(() => {
    return plants.map(plant => ({
      plant,
      dates: getPlantDates(plant, frostData).map(d => ({
        ...d,
        formatted: d.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      })),
    })).sort((a, b) => {
      // Sort by earliest action date
      const aFirst = a.dates[0]?.date || new Date(9999, 0)
      const bFirst = b.dates[0]?.date || new Date(9999, 0)
      return aFirst - bFirst
    })
  }, [plants, frostData])

  return (
    <div className="mt-10">
      <h2
        className="text-xl mb-4 text-stone-700"
        style={{ fontFamily: "'DM Serif Display', serif" }}
      >
        Plant-by-Plant Guide
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        {plantSchedules.map(({ plant, dates }) => (
          <div
            key={plant.name}
            className="bg-white rounded-xl border border-stone-200 p-4 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{plant.emoji}</span>
                <div>
                  <h3 className="font-semibold text-stone-800 text-sm">{plant.name}</h3>
                  <span
                    className="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded"
                    style={{
                      color: CATEGORIES[plant.category].color,
                      backgroundColor: CATEGORIES[plant.category].color + '18',
                    }}
                  >
                    {CATEGORIES[plant.category].label}
                  </span>
                </div>
              </div>
              {plant.daysToHarvest && (
                <span className="text-[10px] text-stone-400 whitespace-nowrap mt-1">
                  {plant.daysToHarvest[0]}–{plant.daysToHarvest[1]} days to harvest
                </span>
              )}
            </div>

            <div className="space-y-1">
              {dates.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className={`font-medium ${ACTION_COLORS[d.action]}`}>
                    {ACTION_LABELS[d.action]}:
                  </span>
                  <span className="text-stone-600">≈ {d.formatted}</span>
                </div>
              ))}
            </div>

            {plant.notes && (
              <p className="text-[11px] text-stone-400 mt-2 leading-relaxed">{plant.notes}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
