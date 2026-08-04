import { calculateBill } from "./calculator";

/**
 * Simple solar savings model:
 * - solarCapacityKW: installed solar (kW)
 * - assume avgSunHoursPerDay = 4.5 (configurable)
 */
export function solarSavings(units: number, solarCapacityKW: number, avgSunHours = 4.5) {
  const monthlyOffset = parseFloat((solarCapacityKW * avgSunHours * 30).toFixed(2)); // kWh per month
  const bimonthlyOffset = monthlyOffset * 2;
  const unitsOffset = Math.min(units, Math.round(bimonthlyOffset));
  const currentBill = calculateBill(units);
  const newBill = calculateBill(Math.max(0, units - unitsOffset));
  const monthlySavings = parseFloat(((currentBill.totalCost - newBill.totalCost) / 2).toFixed(2));
  const annualSavings = parseFloat(((currentBill.totalCost - newBill.totalCost) * 6).toFixed(2)); // 6 bimonthly periods in a year
  // simple payback assuming ₹70k per kW installed rough estimate -> make configurable in UI
  const installedCostPerKW = 70000;
  const paybackYears = (solarCapacityKW * installedCostPerKW) / (annualSavings || 1);
  const fiveYearSavings = parseFloat(((annualSavings * 5) - (solarCapacityKW * installedCostPerKW)).toFixed(2));

  return {
    unitsOffset,
    monthlySavings,
    annualSavings,
    paybackYears: parseFloat(paybackYears.toFixed(1)),
    fiveYearSavings
  };
}
