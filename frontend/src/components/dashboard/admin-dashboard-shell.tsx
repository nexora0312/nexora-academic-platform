"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  Activity,
  BookOpen,
  Building2,
  ChevronDown,
  GraduationCap,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Users,
  UserRound,
  X,
} from "lucide-react";
import { AccountControls } from "@/features/auth/components/account-controls";

const navigation = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Students", href: "/admin/students", icon: GraduationCap },
  { label: "Lecturers", href: "/admin/lecturers", icon: Users },
  { label: "Departments", href: "/admin/departments", icon: Building2 },
  { label: "Courses", href: "/admin/courses", icon: BookOpen },
  { label: "Recent activities", href: "/admin/activities", icon: Activity },
  { label: "My profile", href: "/admin/profile", icon: UserRound },
];

export function AdminDashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/admin/users") {
    return children;
  }

  const activePage =
    navigation.find((item) => item.href === pathname)?.label ??
    (pathname === "/admin/profile" ? "My profile" : "Administration");

  return (
    <div className="min-h-screen bg-[#fff8f7] text-[#241917] lg:flex">
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-[#241917]/45 lg:hidden"
          onClick={() => setMobileOpen(false)}
          type="button"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[min(84vw,280px)] flex-col border-r border-[#ecd7d5] bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-6">
          <Link className="flex min-w-0 items-center gap-3" href="/admin">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#d9a404] bg-[#570005] text-[#ffefd4]">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-bold tracking-tight text-[#570005]">
                Campus360
              </span>
              <span className="block text-xs text-[#806d69]">ATI Nawalapitiya</span>
            </span>
          </Link>
          <button
            aria-label="Close navigation"
            className="rounded-lg p-2 text-[#58413f] hover:bg-[#fff0ef] lg:hidden"
            onClick={() => setMobileOpen(false)}
            type="button"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="px-5 pb-3 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a28e89]">
          Campus administration
        </div>
        <nav aria-label="Admin navigation" className="flex-1 space-y-1 px-3">
          {navigation.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#570005] text-white shadow-sm shadow-[#570005]/15"
                    : "text-[#58413f] hover:bg-[#fff0ef] hover:text-[#570005]"
                }`}
                href={href}
                key={href}
                onClick={() => setMobileOpen(false)}
              >
                <Icon aria-hidden="true" className="size-[18px]" />
                {label}
                {active && <span className="ml-auto size-1.5 rounded-full bg-[#d9a404]" />}
              </Link>
            );
          })}
        </nav>
        <div className="mx-4 mb-4 rounded-2xl border border-[#f1dfbd] bg-[#ffefd4] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#570005]">
            <span className="size-2 rounded-full bg-[#d9a404]" />
            Semester II · 2026
          </div>
          <p className="mt-2 text-xs leading-5 text-[#705c55]">
            Campus administration at a glance.
          </p>
        </div>
        <div className="border-t border-[#f0e2e0] px-4 py-4">
          <AccountControls />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#ecd7d5] bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              className="rounded-lg p-2 text-[#58413f] hover:bg-[#fff0ef] lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              type="button"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <div>
              <p className="text-[11px] font-medium text-[#947f79]">
                Campus360 <span className="px-1 text-[#d9a404]">/</span>{" "}
                Administration
              </p>
              <p className="text-sm font-semibold text-[#241917]">{activePage}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden items-center gap-2 rounded-full border border-[#f1dfbd] bg-[#ffefd4] px-3 py-1.5 text-xs font-medium text-[#705c25] sm:flex">
              <span className="size-1.5 rounded-full bg-[#d9a404]" />
              Semester II · 2026
            </span>
            <Link
              aria-label="View my profile"
              className={`flex size-9 items-center justify-center rounded-full border ${
                pathname === "/admin/profile"
                  ? "border-[#d9a404] bg-[#570005] text-white"
                  : "border-[#ecd7d5] bg-[#fff8f7] text-[#570005] hover:bg-[#fff0ef]"
              }`}
              href="/admin/profile"
            >
              <UserRound aria-hidden="true" className="size-4" />
            </Link>
            <ChevronDown aria-hidden="true" className="hidden size-4 text-[#947f79] sm:block" />
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
