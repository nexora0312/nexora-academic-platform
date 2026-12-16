import { notFound } from "next/navigation";
import {
  LecturerDashboard,
  lecturerSections,
} from "@/features/lecturer-dashboard/lecturer-dashboard";
import { getLecturerDashboardData } from "@/features/lecturer-dashboard/lecturer-dashboard-data";

export default async function LecturerSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const requestedSection = lecturerSections.find((item) => item.slug === section);

  if (!requestedSection || requestedSection.slug === "") notFound();

  const data = await getLecturerDashboardData();
  return <LecturerDashboard data={data} section={requestedSection.slug} />;
}