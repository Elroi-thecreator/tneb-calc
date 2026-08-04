import React from "react";

export default function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 ${className}`}>
      {children}
    </div>
  );
}
