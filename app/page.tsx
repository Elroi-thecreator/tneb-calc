import Card from "../components/Card";
import UsageCharts from "../components/Charts/UsageCharts";
import CalculatorForm from "../components/CalculatorForm";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-xl p-8 bg-[linear-gradient(135deg,#0077b6, #00b4d8, #90e0ef)] text-white shadow-lg">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold">TANGEDCO Smart Bill Calculator</h1>
          <p className="mt-2 text-lg">Accurate TANGEDCO bill calculations, savings simulations, appliance-level breakdowns, and solar offsets.</p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-lg font-semibold">Quick Calculator</h3>
          <div className="mt-4">
            <CalculatorForm initialUnits={420} />
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold">Savings Simulator</h3>
          <p className="mt-2 text-sm text-gray-500">See impacts of reducing usage by 50, 100, 150, 200 units.</p>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold">AI Recommendations</h3>
          <p className="mt-2 text-sm text-gray-500">Contextual tips to reduce your bill and cross thresholds smartly.</p>
        </Card>
      </section>

      <section>
        <UsageCharts />
      </section>
    </div>
  );
}
