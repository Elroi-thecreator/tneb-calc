import CalculatorForm from "../../components/CalculatorForm";
import Card from "../../components/Card";
import SlabBreakdown from "../../components/SlabBreakdown";
import { calculateBill } from "../../lib/calculator";

export default function CalculatorPage() {
  // Server-side default calculation for a sample
  const sample = calculateBill(420);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">TANGEDCO Bill Calculator</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CalculatorForm initialUnits={420} />
        </Card>

        <Card>
          <h3 className="text-lg font-medium mb-3">Slab Breakdown</h3>
          <SlabBreakdown breakdown={sample.breakdown} />
          <div className="mt-4">
            <div>Total: ₹{sample.totalCost}</div>
            <div className="text-sm text-gray-500">Cost per unit: ₹{sample.costPerUnit}</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
