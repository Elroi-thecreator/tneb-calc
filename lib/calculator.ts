import tariffsJson from "../data/tariffs.json";
import { TariffsFile, Slab } from "../types/tariff";
import { BillResult, SlabResult } from "../types/bill";

const tariffs = tariffsJson as TariffsFile;

/**
 * Calculate bill based on units and the tariff JSON profiles.
 * The engine picks `upto500` if units <= 500, else `above500`.
 */
export function calculateBill(units: number): BillResult {
  units = Math.max(0, Math.floor(units));
  const profileKey = units <= 500 ? "upto500" : "above500";
  const profile = tariffs.profiles[profileKey];
  if (!profile) throw new Error(`Tariff profile ${profileKey} not found`);

  const breakdown: SlabResult[] = [];
  let remainingUnits = units;
  let totalCost = 0;
  // iterate slabs in order
  for (const slab of profile.slabs) {
    const start = slab.min;
    const end = slab.max ?? Number.POSITIVE_INFINITY;
    if (units < start) {
      // no units in this slab
      breakdown.push({ slab, units: 0, cost: 0 });
      continue;
    }
    const slabUnits = Math.max(0, Math.min(units, end) - start + 1);
    const cost = parseFloat((slabUnits * slab.rate).toFixed(2));
    breakdown.push({ slab, units: slabUnits, cost });
    totalCost += cost;
    remainingUnits -= slabUnits;
    if (remainingUnits <= 0) break;
  }

  const costPerUnit = units > 0 ? parseFloat((totalCost / units).toFixed(2)) : 0;

  // subsidy estimation:
  // compute subsidy as the monetary saving due to zero-rate slabs compared to the lowest positive rate available.
  const allRates = profile.slabs.map(s => s.rate).filter(r => r > 0);
  const minPositiveRate = allRates.length ? Math.min(...allRates) : 0;
  const subsidy = breakdown
    .filter(b => b.slab.rate === 0)
    .reduce((acc, b) => acc + b.units * minPositiveRate, 0);
  const subsidyRounded = parseFloat(subsidy.toFixed(2));

  return {
    units,
    totalCost: parseFloat(totalCost.toFixed(2)),
    breakdown,
    costPerUnit,
    subsidy: subsidyRounded,
    appliedProfile: profileKey
  };
}

/**
 * Helper to build a friendly slab display string
 */
export function slabLabel(slab: Slab) {
  const to = slab.max === null ? "Above" : slab.max;
  const from = slab.min;
  return slab.max === null ? `${from}+` : `${from}-${to}`;
}
