"use client";
import { SlabResult } from "../types/bill";
import { slabLabel } from "../lib/calculator";

export default function SlabBreakdown({ breakdown }: { breakdown: SlabResult[] }) {
  return (
    <div className="space-y-2">
      {breakdown.map((b, i) => (
        <div key={i} className="flex justify-between items-center">
          <div className="text-sm text-gray-600 dark:text-gray-300">{slabLabel(b.slab)}</div>
          <div className="text-sm text-right">
            <div>{b.units} units</div>
            <div className="text-sm text-gray-500">₹{b.cost.toFixed(2)}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
