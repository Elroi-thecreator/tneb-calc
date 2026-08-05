import React, { useState } from 'react'

type Result = {
  units: number;
  totalCost: number;
  costPerUnit: number;
  subsidy: number;
  appliedProfile: string;
}

const API = import.meta.env.VITE_API_URL || ''

export default function CalculatorForm() {
  const [units, setUnits] = useState<number>(420)
  const [result, setResult] = useState<Result | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch((API || '') + '/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ units })
      })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setResult(data)
    } catch (err: any) {
      setError(err.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-white dark:bg-slate-900/60 p-6 rounded-xl shadow-md space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">Units (bi-monthly)</label>
        <input
          type="number"
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
          className="mt-2 w-full p-3 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" className="px-4 py-2 bg-tangedco-500 text-white rounded-md shadow">Calculate</button>
        <button
          type="button"
          className="px-4 py-2 border rounded-md bg-white/50 dark:bg-gray-800"
          onClick={() => {
            setUnits(0)
            setResult(null)
          }}
        >
          Reset
        </button>
        {loading && <div className="text-sm text-gray-500">Calculating…</div>}
      </div>

      {error && <div className="text-sm text-red-500">{error}</div>}

      {result && (
        <div className="mt-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-md">
          <div className="text-lg font-semibold">Total: ₹{result.totalCost}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Cost/unit: ₹{result.costPerUnit}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Profile: {result.appliedProfile}</div>
          <div className="text-sm text-emerald-600">Subsidy: ₹{result.subsidy}</div>
        </div>
      )}
    </form>
  )
}
