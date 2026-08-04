import Card from "../../components/Card";
import dynamic from "next/dynamic";
import { solarSavings } from "../../lib/solar";
import CalculatorForm from "../../components/CalculatorForm";

export default function SolarPage() {
  // server default to show example
  const example = solarSavings(600, 3); // 3 kW example

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Solar Savings Calculator</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <p className="text-sm">Example: 600 units, 3kW</p>
          <div className="mt-2">
            <div>Units offset (bimonthly): {example.unitsOffset}</div>
            <div>Monthly savings: ₹{example.monthlySavings}</div>
            <div>Annual savings: ₹{example.annualSavings}</div>
            <div>Payback (yrs): {example.paybackYears}</div>
          </div>
        </Card>

        <Card>
          <CalculatorForm initialUnits={600} />
        </Card>
      </div>
    </div>
  );
}