import React, { useEffect, useState, useRef } from 'react'
import CalculatorForm from './components/CalculatorForm'
import { pingBackend, getApiBase } from './api'
import Header from './components/Header'

export default function App() {
  const [status, setStatus] = useState<'unknown'|'online'|'offline'>('unknown')
  const [lastPing, setLastPing] = useState<number | null>(null)
  const [keepAlive, setKeepAlive] = useState(false)
  const intervalRef = useRef<number | null>(null)
  const API = getApiBase()

  async function check() {
    if (!API) {
      setStatus('offline')
      return
    }
    const res = await pingBackend(5000)
    if (res.ok) {
      setStatus('online')
      setLastPing(Date.now())
    } else {
      setStatus('offline')
    }
  }

  useEffect(() => {
    check()
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [])

  useEffect(() => {
    if (keepAlive) {
      check()
      intervalRef.current = window.setInterval(check, 5 * 60 * 1000)
    } else {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [keepAlive])

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-slate-900 dark:to-slate-800 transition-colors">
      <div className="max-w-3xl mx-auto p-4">
        <Header />

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="text-sm">Backend: <strong className={`${status === 'online' ? 'text-emerald-600' : status === 'offline' ? 'text-red-500' : 'text-gray-500'}`}>{status}</strong></div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border rounded-md" onClick={() => check()}>Connect</button>
            <button className="px-3 py-1 border rounded-md" onClick={() => setKeepAlive(k => !k)}>{keepAlive ? 'Stop keep-alive' : 'Keep alive'}</button>
          </div>
        </div>

        {lastPing && <div className="text-xs text-gray-500 mt-2">Last successful ping: {new Date(lastPing).toLocaleTimeString()}</div>}

        <main className="mt-6">
          <section className="mb-6">
            <div className="rounded-xl p-6 bg-hero-gradient text-white shadow-lg">
              <h2 className="text-2xl font-bold">Accurate TANGEDCO bill calculations</h2>
              <p className="mt-1 text-sm opacity-90">Calculate your bi-monthly bill, explore solar offsets and savings.</p>
            </div>
          </section>

          <section>
            <CalculatorForm />
          </section>
        </main>

        {!API && (
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 rounded-md">VITE_API_URL is not set. The UI cannot reach the backend until you set the VITE_API_URL environment variable in Render to your backend URL.</div>
        )}
      </div>
    </div>
  )
}
