import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  GraduationCap,
  Plus,
  Users,
} from "lucide-react";
import { recentActivities } from "./admin-mock-data";

const summaries = [
  {
    label: "Total students",
    value: "2,480",
    change: "+8.2%",
    note: "vs. last semester",
    href: "/admin/students",
    icon: GraduationCap,
    tint: "bg-[#fff0ef] text-[#7a1214]",
    trend: "up",
  },
  {
    label: "Total lecturers",
    value: "86",
    change: "+3.4%",
    note: "vs. last semester",
    href: "/admin/lecturers",
    icon: Users,
    tint: "bg-[#ffefd4] text-[#8e6d13]",
    trend: "up",
  },
  {
    label: "Departments",
    value: "12",
    change: "No change",
    note: "across the campus",
    href: "/admin/departments",
    icon: Building2,
    tint: "bg-[#f4e9e7] text-[#7a1214]",
    trend: "same",
  },
  {
    label: "Active courses",
    value: "64",
    change: "+5.1%",
    note: "vs. last semester",
    href: "/admin/courses",
    icon: BookOpen,
    tint: "bg-[#f7f0dc] text-[#8e6d13]",
    trend: "up",
  },
];

const quickActions = [
  { label: "Add student", href: "/admin/students", icon: GraduationCap },
  { label: "Add lecturer", href: "/admin/lecturers", icon: Users },
  { label: "Add department", href: "/admin/departments", icon: Building2 },
  { label: "Add course", href: "/admin/courses", icon: BookOpen },
];

export function AdminOverview() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#8e6d13]">Monday, December 14, 2026</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#241917] sm:text-[30px]">
            Good morning, Admin
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#806d69]">
            Here&apos;s what&apos;s happening across your campus today.
          </p>
        </div>
        <Link
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#570005] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7a1214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#570005]"
          href="/admin/students"
        >
          <Plus aria-hidden="true" className="size-4" />
          Add a student
        </Link>
      </section>

      <section aria-label="Campus summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaries.map(({ change, href, icon: Icon, label, note, tint, trend, value }) => (
          <Link
            className="group rounded-2xl border border-[#ecd7d5] bg-white p-5 shadow-[0_2px_12px_rgba(87,0,5,0.025)] transition hover:-translate-y-0.5 hover:border-[#d9a404]/60 hover:shadow-md"
            href={href}
            key={label}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[#806d69]">{label}</p>
                <p className="mt-3 text-[30px] font-bold leading-none tracking-tight text-[#241917]">
                  {value}
                </p>
              </div>
              <span className={`flex size-11 items-center justify-center rounded-xl ${tint}`}>
                <Icon aria-hidden="true" className="size-[21px]" />
              </span>
            </div>
            <div className="mt-5 flex items-center justify-between gap-2">
              <p className="flex items-center gap-1 text-xs">
                {trend === "up" ? (
                  <ArrowUpRight aria-hidden="true" className="size-3.5 text-emerald-700" />
                ) : null}
                <span className={trend === "up" ? "font-semibold text-emerald-700" : "text-[#806d69]"}>
                  {change}
                </span>
                <span className="text-[#a28e89]">{note}</span>
              </p>
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-[#b8a4a0] transition group-hover:translate-x-0.5 group-hover:text-[#570005]"
              />
            </div>
          </Link>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.8fr)]">
        <div className="overflow-hidden rounded-2xl border border-[#ecd7d5] bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-[#f1e4e2] px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-semibold text-[#241917]">Recent activities</h2>
              <p className="mt-1 text-xs text-[#947f79]">Latest updates from your campus</p>
            </div>
            <Link
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#7a1214] hover:text-[#570005]"
              href="/admin/activities"
            >
              View all <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-[#f5eeec]">
            {recentActivities.slice(0, 4).map((activity) => (
              <div className="flex items-center gap-3 px-5 py-4 sm:px-6" key={`${activity.person}-${activity.target}`}>
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${activity.color}`}>
                  {activity.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-[#58413f]">
                    <span className="font-semibold text-[#241917]">{activity.person}</span>{" "}
                    {activity.action.toLowerCase()}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#947f79]">{activity.target}</p>
                </div>
                <span className="shrink-0 text-[11px] text-[#a28e89]">{activity.time}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#f1e4e2] px-5 py-3.5 sm:px-6">
            <Link
              className="text-xs font-medium text-[#7a1214] hover:underline"
              href="/admin/activities"
            >
              See all activity
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#ecd7d5] bg-white p-5 sm:p-6">
          <div>
            <h2 className="font-semibold text-[#241917]">Quick actions</h2>
            <p className="mt-1 text-xs text-[#947f79]">Shortcuts to common tasks</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {quickActions.map(({ href, icon: Icon, label }) => (
              <Link
                className="group flex min-h-28 flex-col justify-between rounded-xl border border-[#f0e2e0] bg-[#fffdfc] p-3.5 transition hover:border-[#d9a404] hover:bg-[#fff8f1]"
                href={href}
                key={label}
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-[#fff0ef] text-[#7a1214] group-hover:bg-[#ffefd4]">
                  <Icon aria-hidden="true" className="size-[18px]" />
                </span>
                <span className="mt-4 flex items-center justify-between gap-1 text-xs font-semibold text-[#58413f] group-hover:text-[#570005]">
                  {label}
                  <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-[#ecd7d5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-[#ffefd4] text-[#8e6d13]">
            <GraduationCap aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#241917]">Semester II is in progress</p>
            <p className="mt-0.5 text-xs text-[#947f79]">Academic year 2026 · Campus overview data</p>
          </div>
        </div>
        <Link
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#7a1214] hover:underline"
          href="/admin/courses"
        >
          Browse courses <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>
    </div>
  );
}
