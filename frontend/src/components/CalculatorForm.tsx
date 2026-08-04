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
    <form onSubmit={onSubmit} style={{display:'grid',gap:12}}>
      <label>
        Units (bi-monthly)
        <input type="number" value={units} onChange={e => setUnits(Number(e.target.value))} />
      </label>
      <div>
        <button type="submit">Calculate</button>
        <button type="button" onClick={() => { setUnits(0); setResult(null) }} style={{marginLeft:8}}>Reset</button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}
      {result && (
        <div>
          <div>Total: ₹{result.totalCost}</div>
          <div>Cost/unit: ₹{result.costPerUnit}</div>
          <div>Profile: {result.appliedProfile}</div>
          <div>Subsidy: ₹{result.subsidy}</div>
        </div>
      )}
    </form>
  )
}
