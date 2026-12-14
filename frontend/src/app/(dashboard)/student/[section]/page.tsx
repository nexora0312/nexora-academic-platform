import { notFound } from "next/navigation";
import {
  StudentDashboard,
  studentSections,
} from "@/features/student-dashboard/student-dashboard";

export default async function StudentSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const requestedSection = studentSections.find((item) => item.slug === section);

  if (!requestedSection || requestedSection.slug === "") notFound();

  return <StudentDashboard section={requestedSection.slug} />;
}
