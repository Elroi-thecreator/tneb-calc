import Card from "../../components/Card";
import dynamic from "next/dynamic";
import ApplianceForm from "../../components/ApplianceForm";

export default function AppliancesPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Appliance Calculator</h2>
      <Card>
        <ApplianceForm />
      </Card>
    </div>
  );
}