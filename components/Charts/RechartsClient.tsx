"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28EFF", "#FF6B6B"];

export default function RechartsClient({ data }: { data?: any }) {
  const pie = data?.pie ?? [{ name: "Slab A", value: 50 }, { name: "Slab B", value: 30 }, { name: "Slab C", value: 20 }];
  const bars = data?.bars ?? [
    { month: "Apr", units: 300 },
    { month: "May", units: 420 },
    { month: "Jun", units: 380 }
  ];
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="h-64 bg-white dark:bg-gray-900 p-4 rounded-md shadow">
        <h3 className="text-sm font-medium mb-2">Bill Breakdown</h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pie} dataKey="value" nameKey="name" outerRadius={80} label>
              {pie.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="h-64 bg-white dark:bg-gray-900 p-4 rounded-md shadow">
        <h3 className="text-sm font-medium mb-2">Monthly Usage</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={bars}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="units" fill="#0077b6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
