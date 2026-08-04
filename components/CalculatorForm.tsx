"use client";
import { useState } from "react";
import { calculateBill } from "../lib/calculator"; // client usage only for instant local calculations
import type { BillResult } from "../types/bill";

export default function CalculatorForm({ initialUnits = 420 }: { initialUnits?: number }) {
  const [units, setUnits] = useState<number>(initialUnits);
  const [result, setResult] = useState<BillResult | null>(() => calculateBill(initialUnits));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const r = calculateBill(units);
    setResult(r);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <div className="text-sm font-medium text-gray-700 dark:text-gray-200">Units consumed (bi-monthly)</div>
        <input
          type="number"
          value={units}
          min={0}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="mt-2 w-full p-3 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
        />
      </label>

      <div className="flex gap-3">
        <button className="px-4 py-2 bg-tangedco-500 text-white rounded-md shadow">Calculate</button>
        <button
          type="button"
          className="px-4 py-2 border rounded-md"
          onClick={() => {
            setUnits(0);
            setResult(calculateBill(0));
          }}
        >
          Reset
        </button>
      </div>

      {result && (
        <div className="mt-4 space-y-3">
          <div className="text-sm">Applied profile: <strong>{result.appliedProfile}</strong></div>
          <div className="text-2xl font-semibold">Total: ₹{result.totalCost}</div>
          <div className="text-sm text-gray-500">Cost per unit: ₹{result.costPerUnit}</div>
          <div className="text-sm text-emerald-600">Subsidy applied: ₹{result.subsidy}</div>
        </div>
      )}
    </form>
  );
}
