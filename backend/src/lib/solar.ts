import { calculateBill } from './calculator'

export function solarSavings(units: number, solarCapacityKW: number, avgSunHours = 4.5) {
  const monthlyOffset = parseFloat((solarCapacityKW * avgSunHours * 30).toFixed(2))
  const bimonthlyOffset = monthlyOffset * 2
  const unitsOffset = Math.min(units, Math.round(bimonthlyOffset))
  const currentBill = calculateBill(units)
  const newBill = calculateBill(Math.max(0, units - unitsOffset))
  const monthlySavings = parseFloat(((currentBill.totalCost - newBill.totalCost) / 2).toFixed(2))
  const annualSavings = parseFloat(((currentBill.totalCost - newBill.totalCost) * 6).toFixed(2))
  const installedCostPerKW = 70000
  const paybackYears = (solarCapacityKW * installedCostPerKW) / (annualSavings || 1)
  const fiveYearSavings = parseFloat(((annualSavings * 5) - (solarCapacityKW * installedCostPerKW)).toFixed(2))

  return { unitsOffset, monthlySavings, annualSavings, paybackYears: parseFloat(paybackYears.toFixed(1)), fiveYearSavings }
}
