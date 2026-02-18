/**
 * Calculate planting dates for a plant relative to frost dates.
 * Returns an array of { action, date } objects.
 */
export function getPlantDates(plant, frostData) {
  const { lastSpringFrost, firstFallFrost } = frostData
  const dates = []
  const year = new Date().getFullYear()

  // Start indoors: X weeks before last frost
  if (plant.startIndoorsWeeksBefore != null) {
    const d = new Date(lastSpringFrost)
    d.setDate(d.getDate() - plant.startIndoorsWeeksBefore * 7)
    dates.push({ action: 'indoor', date: d })
  }

  // Transplant: X weeks after last frost
  if (plant.transplantWeeksAfter != null) {
    const d = new Date(lastSpringFrost)
    d.setDate(d.getDate() + plant.transplantWeeksAfter * 7)
    dates.push({ action: 'transplant', date: d })
  }

  // Direct sow before frost
  if (plant.directSowWeeksBefore != null) {
    const d = new Date(lastSpringFrost)
    d.setDate(d.getDate() - plant.directSowWeeksBefore * 7)
    dates.push({ action: 'directSow', date: d })
  }

  // Direct sow after frost
  if (plant.directSowWeeksAfter != null) {
    const d = new Date(lastSpringFrost)
    d.setDate(d.getDate() + plant.directSowWeeksAfter * 7)
    dates.push({ action: 'directSow', date: d })
  }

  // Clamp dates to current year (for frost-free zones where dates spill into prev year)
  const jan1 = new Date(year, 0, 1)
  const dec31 = new Date(year, 11, 31)
  return dates
    .map(d => ({
      ...d,
      date: d.date < jan1 ? jan1 : d.date > dec31 ? dec31 : d.date,
    }))
    .sort((a, b) => a.date - b.date)
}
