import { LecturerDashboard } from "@/features/lecturer-dashboard/lecturer-dashboard";
import { getLecturerDashboardData } from "@/features/lecturer-dashboard/lecturer-dashboard-data";

export default async function LecturerOverviewPage() {
  const data = await getLecturerDashboardData();
  return <LecturerDashboard data={data} section="" />;
}