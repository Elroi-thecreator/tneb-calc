import React from 'react'
import CalculatorForm from './components/CalculatorForm'

export default function App() {
  return (
    <div style={{maxWidth:800,margin:'2rem auto',fontFamily:'system-ui,Segoe UI,Roboto'}}>
      <h1>TANGEDCO Smart Bill (Static UI)</h1>
      <CalculatorForm />
    </div>
  )
}
