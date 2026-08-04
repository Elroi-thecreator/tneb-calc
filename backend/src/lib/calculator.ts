import tariffsJson from '../../data/tariffs.json'

type Slab = { min: number; max: number | null; rate: number }

type SlabResult = { slab: Slab; units: number; cost: number }

type BillResult = { units: number; totalCost: number; breakdown: SlabResult[]; costPerUnit: number; subsidy: number; appliedProfile: string }

const tariffs = tariffsJson as any

export function calculateBill(unitsIn: number): BillResult {
  const units = Math.max(0, Math.floor(unitsIn))
  const profileKey = units <= 500 ? 'upto500' : 'above500'
  const profile = tariffs.profiles[profileKey]
  if (!profile) throw new Error(`Tariff profile ${profileKey} not found`)

  const breakdown: SlabResult[] = []
  let remainingUnits = units
  let totalCost = 0

  for (const slab of profile.slabs) {
    const start = slab.min
    const end = slab.max ?? Number.POSITIVE_INFINITY
    if (units < start) {
      breakdown.push({ slab, units: 0, cost: 0 })
      continue
    }
    const slabUnits = Math.max(0, Math.min(units, end) - start + 1)
    const cost = parseFloat((slabUnits * slab.rate).toFixed(2))
    breakdown.push({ slab, units: slabUnits, cost })
    totalCost += cost
    remainingUnits -= slabUnits
    if (remainingUnits <= 0) break
  }

  const costPerUnit = units > 0 ? parseFloat((totalCost / units).toFixed(2)) : 0

  const allRates = profile.slabs.map((s: any) => s.rate).filter((r: number) => r > 0)
  const minPositiveRate = allRates.length ? Math.min(...allRates) : 0
  const subsidy = breakdown.filter(b => b.slab.rate === 0).reduce((acc, b) => acc + b.units * minPositiveRate, 0)

  return { units, totalCost: parseFloat(totalCost.toFixed(2)), breakdown, costPerUnit, subsidy: parseFloat(subsidy.toFixed(2)), appliedProfile: profileKey }
}
