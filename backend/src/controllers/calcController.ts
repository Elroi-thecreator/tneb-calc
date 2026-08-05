import { Router } from 'express'
import { calculateBill } from '../lib/calculator'
import { solarSavings } from '../lib/solar'
import tariffs from '../data/tariffs.json'

const router = Router()

router.get('/tariffs', (req, res) => res.json(tariffs))

router.get('/health', (req, res) => res.json({ status: 'ok', timestamp: Date.now() }))

router.post('/calculate', (req, res) => {
  const { units } = req.body
  if (typeof units !== 'number') return res.status(400).json({ error: 'units required' })
  try {
    const result = calculateBill(units)
    res.json(result)
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
})

router.post('/solar', (req, res) => {
  const { units, solarCapacityKW, avgSunHours } = req.body
  if (typeof units !== 'number' || typeof solarCapacityKW !== 'number') return res.status(400).json({ error: 'units and solarCapacityKW required' })
  const out = solarSavings(units, solarCapacityKW, avgSunHours ?? 4.5)
  res.json(out)
})

export default router
