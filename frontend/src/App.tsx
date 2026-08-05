import React, { useEffect, useState, useRef } from 'react'
import CalculatorForm from './components/CalculatorForm'
import { pingBackend, getApiBase } from './api'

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
    // initial check on mount
    check()
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [])

  useEffect(() => {
    if (keepAlive) {
      // ping immediately and then every 5 minutes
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
    <div style={{maxWidth:800,margin:'2rem auto',fontFamily:'system-ui,Segoe UI,Roboto'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h1>TANGEDCO Smart Bill (Static UI)</h1>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <div style={{fontSize:12}}>Backend: <strong style={{color: status === 'online' ? 'green' : status === 'offline' ? 'red' : 'gray'}}>{status}</strong></div>
          <button onClick={() => check()} style={{padding:'6px 8px'}}>Connect</button>
          <button onClick={() => setKeepAlive(k => !k)} style={{padding:'6px 8px'}}>{keepAlive ? 'Stop keep-alive' : 'Keep alive'}</button>
        </div>
      </header>

      {lastPing && <div style={{fontSize:12,color:'#666'}}>Last successful ping: {new Date(lastPing).toLocaleTimeString()}</div>}

      <main style={{marginTop:16}}>
        <CalculatorForm />
      </main>

      {!API && (
        <div style={{marginTop:16,color:'orange'}}>VITE_API_URL is not set. The UI cannot reach the backend until you set the VITE_API_URL environment variable in Render to your backend URL.</div>
      )}
    </div>
  )
}
