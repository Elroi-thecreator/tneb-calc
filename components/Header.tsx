"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-white/60 dark:bg-[#062C33]/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-gradient-to-br from-tangedco-500 to-tangedco-300 rounded-md shadow-md flex items-center justify-center text-white font-bold">
          TS
        </div>
        <div>
          <Link href="/" className="text-xl font-semibold leading-none">
            TANGEDCO Smart Bill
          </Link>
          <div className="text-xs text-gray-500">Accurate, actionable & Tamil Nadu focused</div>
        </div>
      </div>
      <nav className="flex items-center gap-4">
        <Link href="/calculator" className="text-sm">Calculator</Link>
        <Link href="/appliances" className="text-sm">Appliances</Link>
        <Link href="/solar" className="text-sm">Solar</Link>
        <Link href="/insights" className="text-sm">Insights</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
