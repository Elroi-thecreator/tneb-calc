import Card from "../../components/Card";
import UsageCharts from "../../components/Charts/UsageCharts";

export default function Insights() {
  // Placeholder charts - real data would be stored or calculated from usage history
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Insights & AI Recommendations</h2>
      <Card>
        <p>Recommendations:</p>
        <ul className="list-disc pl-5 mt-2 text-sm text-gray-600 dark:text-gray-300">
          <li>Reduce AC usage by 1 hour/day to save approx 45 units/month.</li>
          <li>Replace bulbs with LED to reduce lighting load by 40%.</li>
          <li>Maintain usage under 500 units to access the lower profile slab.</li>
        </ul>
      </Card>

      <UsageCharts />
    </div>
  );
}
