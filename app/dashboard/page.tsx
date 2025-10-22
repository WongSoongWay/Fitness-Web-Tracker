import DashboardSummary from "@components/DashboardSummary";

export const dynamic = "force-static";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardSummary />
    </div>
  );
}
