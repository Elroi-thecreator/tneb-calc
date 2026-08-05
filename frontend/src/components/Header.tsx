import React from 'react'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-white/60 dark:bg-slate-900/70 backdrop-blur-md rounded-b-lg">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-tangedco-500 to-tangedco-300 rounded-md shadow-md flex items-center justify-center text-white font-bold">TS</div>
        <div>
          <div className="text-lg font-semibold">TANGEDCO Smart Bill</div>
          <div className="text-xs text-gray-500 dark:text-gray-300">Accurate bills · Savings · Solar</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <nav className="hidden md:flex gap-4 text-sm text-gray-700 dark:text-gray-200">
          <a href="#" className="hover:underline">Calculator</a>
          <a href="#" className="hover:underline">Appliances</a>
          <a href="#" className="hover:underline">Solar</a>
          <a href="#" className="hover:underline">Insights</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
