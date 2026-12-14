import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  UserRound,
} from "lucide-react";
import { AccountControls } from "@/features/auth/components/account-controls";
import {
  getStudentDashboardData,
  type AttendanceSummary,
  type LearningMaterial,
  type StudentCourse,
  type StudentDashboardData,
  type StudentNotification,
  type UpcomingClass,
} from "./student-dashboard-data";

export const studentSections = [
  { slug: "", label: "Overview", icon: LayoutDashboard },
  { slug: "profile", label: "My profile", icon: UserRound },
  { slug: "courses", label: "My courses", icon: BookOpen },
  { slug: "classes", label: "Upcoming classes", icon: CalendarDays },
  { slug: "materials", label: "Learning materials", icon: FileText },
  { slug: "attendance", label: "Attendance", icon: Check },
  { slug: "notifications", label: "Notifications", icon: Bell },
] as const;

export type StudentSection = (typeof studentSections)[number]["slug"];

export async function StudentDashboard({
  section,
}: {
  section: StudentSection;
}) {
  const data = await getStudentDashboardData();

  return (
    <div className="min-h-screen bg-[#fff9f7] text-[#302522]">
      <header className="sticky top-0 z-30 border-b-4 border-[#e4bb22] bg-[#781719] text-white shadow-sm">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
          <Link className="flex min-w-0 items-center gap-3" href="/student">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#f2c723] bg-white text-[#781719]">
              <GraduationCap aria-hidden="true" className="size-6" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] font-bold tracking-wide">
                ATI Nawalapitiya
              </span>
              <span className="block text-xs text-white/75">
                Student Learning Portal
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              aria-label="View notifications"
              className="relative flex size-10 items-center justify-center rounded-full text-white/90 transition hover:bg-white/10 hover:text-white"
              href="/student/notifications"
            >
              <Bell aria-hidden="true" className="size-5" />
              {data.notifications.some((notification) => notification.unread) && (
                <span className="absolute right-2 top-2 size-2 rounded-full bg-[#f2c723] ring-2 ring-[#781719]" />
              )}
            </Link>
            <Link
              className="flex max-w-[220px] items-center gap-2 rounded-full border border-[#e4bb22]/40 bg-[#650c0f] py-1.5 pl-1.5 pr-3 transition hover:bg-[#5a090c] sm:gap-3 sm:pr-4"
              href="/student/profile"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8bd22] text-xs font-bold text-[#4c1112]">
                KP
              </span>
              <span className="hidden min-w-0 sm:block">
                <span className="block truncate text-xs font-semibold">
                  {data.profile.fullName}
                </span>
                <span className="block truncate text-[10px] text-white/70">
                  {data.profile.studentId}
                </span>
              </span>
              <ChevronRight aria-hidden="true" className="hidden size-3.5 sm:block" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        <aside className="sticky top-[76px] hidden h-[calc(100vh-76px)] w-[248px] shrink-0 flex-col border-r border-[#f0dfda] bg-white/80 px-5 py-7 lg:flex">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a28d86]">
            Student portal
          </p>
          <Navigation activeSection={section} />
          <div className="mt-auto rounded-2xl bg-[#fff2ed] p-4">
            <div className="mb-2 flex size-9 items-center justify-center rounded-xl bg-white text-[#781719] shadow-sm">
              <CircleHelp aria-hidden="true" className="size-[18px]" />
            </div>
            <p className="text-sm font-semibold">Need a hand?</p>
            <p className="mt-1 text-xs leading-5 text-[#77625d]">
              Contact your academic office for help with your courses.
            </p>
            <a
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#781719] hover:underline"
              href="mailto:academic.office@ati.ac.lk"
            >
              Contact support <ArrowRight aria-hidden="true" className="size-3" />
            </a>
          </div>
          <div className="mt-4 border-t border-[#f0dfda] pt-4">
            <AccountControls />
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 pb-12 pt-5 sm:px-7 sm:pt-8 lg:px-10 lg:pt-9">
          <div className="mb-7 overflow-x-auto lg:hidden">
            <Navigation activeSection={section} horizontal />
          </div>
          <SectionContent data={data} section={section} />
        </main>
      </div>
    </div>
  );
}

function Navigation({
  activeSection,
  horizontal = false,
}: {
  activeSection: StudentSection;
  horizontal?: boolean;
}) {
  return (
    <nav
      aria-label="Student dashboard"
      className={
        horizontal
          ? "flex min-w-max gap-2"
          : "flex flex-col gap-1"
      }
    >
      {studentSections.map(({ slug, label, icon: Icon }) => {
        const href = slug ? `/student/${slug}` : "/student";
        const active = activeSection === slug;
        return (
          <Link
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-[#781719] text-white shadow-sm"
                : "text-[#725e58] hover:bg-[#fff1ed] hover:text-[#781719]"
            } ${horizontal ? "whitespace-nowrap" : ""}`}
            href={href}
            key={slug || "overview"}
          >
            <Icon aria-hidden="true" className="size-[17px]" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SectionContent({
  data,
  section,
}: {
  data: StudentDashboardData;
  section: StudentSection;
}) {
  if (section === "") return <Overview data={data} />;
  if (section === "profile") return <ProfileSection data={data} />;
  if (section === "courses") return <CoursesSection courses={data.courses} />;
  if (section === "classes")
    return <ClassesSection classes={data.upcomingClasses} />;
  if (section === "materials")
    return <MaterialsSection materials={data.materials} />;
  if (section === "attendance")
    return <AttendanceSection attendance={data.attendance} />;
  return <NotificationsSection notifications={data.notifications} />;
}

function Overview({ data }: { data: StudentDashboardData }) {
  const unreadCount = data.notifications.filter(
    (notification) => notification.unread,
  ).length;

  return (
    <>
      <div className="mb-7 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(390px,1fr)] xl:items-end">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#f0cbc3] bg-[#fff0ec] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#6d1a1b]">
            <span className="size-1.5 rounded-full bg-[#781719]" />
            Semester II · Lecture Notes Archive
          </p>
          <h1 className="text-[30px] font-bold leading-tight tracking-[-0.035em] text-[#2e211f] sm:text-[38px]">
            Welcome back, {data.profile.fullName.split(" ")[0]}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#796660]">
            {data.profile.course} · Browse your classes, study notes, and
            academic progress.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <StatCard
            icon={<BookOpen aria-hidden="true" className="size-[17px]" />}
            label="Enrolled courses"
            value={String(data.courses.length)}
          />
          <StatCard
            icon={<CalendarDays aria-hidden="true" className="size-[17px]" />}
            label="Upcoming classes"
            value={String(data.upcomingClasses.length)}
          />
          <StatCard
            className="col-span-2 sm:col-span-1"
            icon={<Check aria-hidden="true" className="size-[17px]" />}
            label="Attendance"
            value={`${data.attendance.percentage}%`}
          />
        </div>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(290px,0.9fr)]">
        <div className="space-y-8">
          <section aria-labelledby="my-courses-title">
            <SectionHeading
              actionHref="/student/courses"
              actionLabel="All courses"
              description="Your current semester modules"
              title="My courses"
            />
            {data.courses.length ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {data.courses.slice(0, 4).map((course) => (
                  <CourseCard course={course} key={course.code} />
                ))}
              </div>
            ) : (
              <EmptyState message="Your enrolled courses will appear here." />
            )}
          </section>

          <section aria-labelledby="upcoming-classes-title">
            <SectionHeading
              actionHref="/student/classes"
              actionLabel="View schedule"
              description="Keep an eye on what's coming up"
              title="Upcoming classes"
            />
            {data.upcomingClasses.length ? (
              <div className="overflow-hidden rounded-2xl border border-[#f0dfda] bg-white">
                {data.upcomingClasses.slice(0, 3).map((item, index) => (
                  <ClassRow
                    classItem={item}
                    key={`${item.courseCode}-${item.date}`}
                    last={index === Math.min(data.upcomingClasses.length, 3) - 1}
                  />
                ))}
              </div>
            ) : (
              <EmptyState message="There are no upcoming classes right now." />
            )}
          </section>

          <section aria-labelledby="learning-materials-title">
            <SectionHeading
              actionHref="/student/materials"
              actionLabel="All materials"
              description="Recently shared by your lecturers"
              title="Learning materials"
            />
            {data.materials.length ? (
              <div className="overflow-hidden rounded-2xl border border-[#f0dfda] bg-white">
                {data.materials.slice(0, 3).map((material, index) => (
                  <MaterialRow
                    key={material.title}
                    last={index === Math.min(data.materials.length, 3) - 1}
                    material={material}
                  />
                ))}
              </div>
            ) : (
              <EmptyState message="New lecture notes and study materials will show here." />
            )}
          </section>
        </div>

        <div className="space-y-6">
          <section
            aria-labelledby="profile-title"
            className="rounded-2xl border border-[#f0dfda] bg-white p-5 shadow-[0_3px_14px_rgba(70,24,17,0.035)] sm:p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold" id="profile-title">
                Student profile
              </h2>
              <Link
                aria-label="View full profile"
                className="rounded-full p-1.5 text-[#8b726c] hover:bg-[#fff1ed] hover:text-[#781719]"
                href="/student/profile"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#fff0ec] text-sm font-bold text-[#781719] ring-1 ring-[#f0cbc3]">
                KP
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">
                  {data.profile.fullName}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#8a746e]">
                  {data.profile.studentId}
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3 border-t border-[#f3e7e3] pt-4 text-xs">
              <InfoLine label="Department" value={data.profile.department} />
              <InfoLine label="Account status" value={data.profile.accountStatus}>
                <span className="size-1.5 rounded-full bg-[#37a16a]" />
              </InfoLine>
            </div>
          </section>

          <section
            aria-labelledby="attendance-summary-title"
            className="rounded-2xl border border-[#f0dfda] bg-white p-5 shadow-[0_3px_14px_rgba(70,24,17,0.035)] sm:p-6"
          >
            <SectionHeading
              actionHref="/student/attendance"
              actionLabel="Details"
              title="Attendance summary"
            />
            <div className="mt-5 flex items-center gap-4">
              <div className="relative flex size-[92px] shrink-0 items-center justify-center rounded-full bg-[conic-gradient(#781719_0_92%,#f3e6e2_92%_100%)]">
                <div className="flex size-[72px] items-center justify-center rounded-full bg-white text-lg font-bold text-[#3b2521]">
                  {data.attendance.percentage}%
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold">Great consistency!</p>
                <p className="mt-1 text-xs leading-5 text-[#8a746e]">
                  {data.attendance.attended} of {data.attendance.total} classes
                  attended
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="recent-updates-title"
            className="rounded-2xl border border-[#f0dfda] bg-white p-5 shadow-[0_3px_14px_rgba(70,24,17,0.035)] sm:p-6"
          >
            <SectionHeading
              actionHref="/student/notifications"
              actionLabel="View all"
              title="Recent updates"
            />
            {data.notifications.length ? (
              <>
                <div className="mt-3 divide-y divide-[#f3e7e3]">
                  {data.notifications.slice(0, 2).map((notification) => (
                    <NotificationRow
                      key={notification.title}
                      notification={notification}
                    />
                  ))}
                </div>
                {unreadCount > 0 && (
                  <p className="mt-3 text-[11px] text-[#8a746e]">
                    {unreadCount} unread {unreadCount === 1 ? "update" : "updates"}
                  </p>
                )}
              </>
            ) : (
              <EmptyState message="You're all caught up." />
            )}
          </section>
        </div>
      </div>
    </>
  );
}

function ProfileSection({ data }: { data: StudentDashboardData }) {
  const profile = data.profile;
  return (
    <PageHeader
      eyebrow="Your account"
      subtitle="Your student details and enrollment information."
      title="Student profile"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.8fr)]">
        <section className="rounded-2xl border border-[#f0dfda] bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-center gap-4 border-b border-[#f3e7e3] pb-6">
            <div className="flex size-[68px] items-center justify-center rounded-full bg-[#fff0ec] text-lg font-bold text-[#781719] ring-1 ring-[#f0cbc3]">
              KP
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold">{profile.fullName}</h2>
              <p className="mt-1 break-all text-sm text-[#8a746e]">
                {profile.email}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#eaf7ef] px-3 py-1.5 text-xs font-semibold text-[#217447]">
              <span className="size-1.5 rounded-full bg-[#37a16a]" />
              {profile.accountStatus}
            </span>
          </div>
          <div className="grid gap-x-8 sm:grid-cols-2">
            <ProfileField label="Student ID" value={profile.studentId} />
            <ProfileField label="Full name" value={profile.fullName} />
            <ProfileField label="Email address" value={profile.email} />
            <ProfileField label="Department" value={profile.department} />
            <ProfileField label="Course" value={profile.course} />
            <ProfileField label="Enrollment date" value={profile.enrollmentDate} />
            <ProfileField label="Account status" value={profile.accountStatus} />
          </div>
        </section>
        <aside className="rounded-2xl bg-[#781719] p-6 text-white">
          <div className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-[#f2c723]">
            <GraduationCap aria-hidden="true" className="size-6" />
          </div>
          <h2 className="mt-5 text-lg font-bold">Your learning journey</h2>
          <p className="mt-2 text-sm leading-6 text-white/75">
            Keep your profile details up to date. If anything needs changing,
            please get in touch with the academic office.
          </p>
          <a
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#f2c723] hover:underline"
            href="mailto:academic.office@ati.ac.lk"
          >
            Contact academic office
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </aside>
      </div>
    </PageHeader>
  );
}

function CoursesSection({ courses }: { courses: StudentCourse[] }) {
  return (
    <PageHeader
      eyebrow="Semester II"
      subtitle="Your enrolled courses and the latest resources from each lecturer."
      title="My courses"
    >
      {courses.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <CourseCard course={course} key={course.code} />
          ))}
        </div>
      ) : (
        <EmptyState message="You are not enrolled in any courses yet." />
      )}
    </PageHeader>
  );
}

function ClassesSection({ classes }: { classes: UpcomingClass[] }) {
  return (
    <PageHeader
      eyebrow="Your timetable"
      subtitle="Plan ahead with your upcoming lectures and lab sessions."
      title="Upcoming classes"
    >
      {classes.length ? (
        <div className="overflow-hidden rounded-2xl border border-[#f0dfda] bg-white">
          {classes.map((classItem, index) => (
            <ClassRow
              classItem={classItem}
              key={`${classItem.courseCode}-${classItem.date}`}
              last={index === classes.length - 1}
            />
          ))}
        </div>
      ) : (
        <EmptyState message="There are no upcoming classes scheduled." />
      )}
    </PageHeader>
  );
}

function MaterialsSection({ materials }: { materials: LearningMaterial[] }) {
  return (
    <PageHeader
      eyebrow="Study resources"
      subtitle="Lecture notes, lab guides, and other materials shared by your lecturers."
      title="Learning materials"
    >
      {materials.length ? (
        <div className="overflow-hidden rounded-2xl border border-[#f0dfda] bg-white">
          {materials.map((material, index) => (
            <MaterialRow
              key={material.title}
              last={index === materials.length - 1}
              material={material}
            />
          ))}
        </div>
      ) : (
        <EmptyState message="No learning materials have been shared yet." />
      )}
    </PageHeader>
  );
}

function AttendanceSection({
  attendance,
}: {
  attendance: AttendanceSummary;
}) {
  return (
    <PageHeader
      eyebrow="Your progress"
      subtitle="A snapshot of your attendance across this semester's courses."
      title="Attendance summary"
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.5fr)]">
        <section className="flex flex-col items-center justify-center rounded-2xl border border-[#f0dfda] bg-white p-7 text-center shadow-sm">
          <div
            aria-label={`${attendance.percentage}% attendance`}
            className="relative flex size-44 items-center justify-center rounded-full bg-[conic-gradient(#781719_0_var(--attendance),#f3e6e2_var(--attendance)_100%)]"
            style={
              { "--attendance": `${attendance.percentage}%` } as CSSProperties
            }
            role="img"
          >
            <div className="flex size-[138px] flex-col items-center justify-center rounded-full bg-white">
              <span className="text-[34px] font-bold tracking-tight">
                {attendance.percentage}%
              </span>
              <span className="mt-0.5 text-xs text-[#8a746e]">attendance</span>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold">Good work, keep it up!</p>
          <p className="mt-1 text-xs text-[#8a746e]">
            {attendance.attended} of {attendance.total} classes attended
          </p>
        </section>
        <section className="rounded-2xl border border-[#f0dfda] bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-base font-bold">Attendance by course</h2>
          {attendance.recent.length ? (
            <div className="mt-4 divide-y divide-[#f3e7e3]">
              {attendance.recent.map((course) => {
                const percentage = Math.round(
                  (course.attended / course.total) * 100,
                );
                return (
                  <div className="py-4 first:pt-1" key={course.courseCode}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold text-[#781719]">
                          {course.courseCode}
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {course.courseName}
                        </p>
                      </div>
                      <span className="text-sm font-bold">{percentage}%</span>
                    </div>
                    <div
                      aria-label={`${course.courseName}: ${percentage}%`}
                      className="mt-3 h-2 overflow-hidden rounded-full bg-[#f3e6e2]"
                      role="img"
                    >
                      <div
                        className="h-full rounded-full bg-[#781719]"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#8a746e]">
                      {course.attended} of {course.total} sessions attended
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState message="Attendance details will appear here once they are available." />
          )}
        </section>
      </div>
    </PageHeader>
  );
}

function NotificationsSection({
  notifications,
}: {
  notifications: StudentNotification[];
}) {
  const unread = notifications.filter((notification) => notification.unread).length;
  return (
    <PageHeader
      eyebrow="Stay in the loop"
      subtitle="Important course updates and reminders from your lecturers."
      title="Notifications"
    >
      <section className="max-w-3xl overflow-hidden rounded-2xl border border-[#f0dfda] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#f3e7e3] px-5 py-4">
          <h2 className="text-sm font-bold">All updates</h2>
          <span className="rounded-full bg-[#fff0ec] px-2.5 py-1 text-[11px] font-semibold text-[#781719]">
            {unread} unread
          </span>
        </div>
        {notifications.length ? (
          notifications.map((notification) => (
            <NotificationRow
              key={notification.title}
              notification={notification}
            />
          ))
        ) : (
          <div className="p-5">
            <EmptyState message="You're all caught up. New updates will appear here." />
          </div>
        )}
      </section>
    </PageHeader>
  );
}

function PageHeader({
  children,
  eyebrow,
  subtitle,
  title,
}: {
  children: ReactNode;
  eyebrow: string;
  subtitle: string;
  title: string;
}) {
  return (
    <>
      <div className="mb-7">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a1847c]">
          {eyebrow}
        </p>
        <h1 className="text-[30px] font-bold leading-tight tracking-[-0.035em] text-[#2e211f] sm:text-[36px]">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#796660]">
          {subtitle}
        </p>
      </div>
      {children}
    </>
  );
}

function StatCard({
  className = "",
  icon,
  label,
  value,
}: {
  className?: string;
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#f0dfda] bg-white px-4 py-3.5 shadow-[0_2px_8px_rgba(70,24,17,0.025)] ${className}`}
    >
      <div className="flex items-center gap-2 text-[#8a746e]">
        <span className="text-[#781719]">{icon}</span>
        <p className="text-[11px] font-medium">{label}</p>
      </div>
      <p className="mt-1.5 text-[27px] font-bold leading-none tracking-tight text-[#322320]">
        {value}
      </p>
    </div>
  );
}

function SectionHeading({
  actionHref,
  actionLabel,
  description,
  title,
}: {
  actionHref?: string;
  actionLabel?: string;
  description?: string;
  title: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold tracking-tight" id={`${title.toLowerCase().replaceAll(" ", "-")}-title`}>
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs text-[#8a746e]">{description}</p>
        )}
      </div>
      {actionHref && actionLabel && (
        <Link
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#781719] hover:underline"
          href={actionHref}
        >
          {actionLabel} <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      )}
    </div>
  );
}

function CourseCard({ course }: { course: StudentCourse }) {
  const tint =
    course.color === "amber"
      ? "bg-[#fff4df] text-[#815300]"
      : course.color === "blue"
        ? "bg-[#eaf3ff] text-[#285c96]"
        : course.color === "green"
          ? "bg-[#eaf6ed] text-[#35794a]"
          : "bg-[#fff0ec] text-[#781719]";

  return (
    <Link
      className="group rounded-2xl border border-[#f0dfda] bg-white p-5 shadow-[0_2px_8px_rgba(70,24,17,0.025)] transition hover:-translate-y-0.5 hover:border-[#e6c6bd] hover:shadow-[0_8px_24px_rgba(70,24,17,0.07)]"
      href="/student/materials"
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${tint}`}>
          {course.code}
        </span>
        <span className="text-[10px] text-[#8a746e]">
          {course.noteCount} notes
        </span>
      </div>
      <h3 className="mt-3 text-[16px] font-bold leading-snug tracking-tight text-[#392a26]">
        {course.name}
      </h3>
      <p className="mt-1.5 text-xs text-[#806b64]">Shared by {course.lecturer}</p>
      <div className="mt-4 flex items-center justify-between border-t border-[#f3e7e3] pt-3">
        <span className="text-[10px] font-medium text-[#806b64]">
          Updated {course.updated}
        </span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 text-[#781719] transition group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}

function ClassRow({
  classItem,
  last,
}: {
  classItem: UpcomingClass;
  last: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:gap-5 sm:px-5 ${
        last ? "" : "border-b border-[#f3e7e3]"
      }`}
    >
      <div className="flex shrink-0 items-center gap-3 sm:w-[112px] sm:flex-col sm:items-start sm:gap-1">
        <span className="rounded-lg bg-[#fff0ec] px-2.5 py-1 text-[11px] font-bold text-[#781719]">
          {classItem.date}
        </span>
        <span className="flex items-center gap-1 text-xs text-[#796660]">
          <Clock3 aria-hidden="true" className="size-3.5" />
          {classItem.time}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold text-[#781719]">
            {classItem.courseCode}
          </span>
          <span className="text-sm font-semibold">{classItem.courseName}</span>
        </div>
        <p className="mt-1 text-xs text-[#8a746e]">{classItem.lecturer}</p>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-[#796660] sm:w-[150px]">
        <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-[#9a8179]" />
        {classItem.location}
      </div>
    </div>
  );
}

function MaterialRow({
  last,
  material,
}: {
  last: boolean;
  material: LearningMaterial;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3.5 sm:px-5 ${
        last ? "" : "border-b border-[#f3e7e3]"
      }`}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0ec] text-[#781719]">
        <FileText aria-hidden="true" className="size-[18px]" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[10px] font-bold text-[#781719]">
            {material.courseCode}
          </span>
          <span className="text-[10px] text-[#9a8179]">
            {material.size} {material.kind}
          </span>
        </div>
        <p className="mt-1 truncate text-sm font-medium">{material.title}</p>
        <p className="mt-0.5 text-[10px] text-[#8a746e]">
          Added {material.uploaded}
        </p>
      </div>
      <button
        aria-label={`Download ${material.title}`}
        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#781719] transition hover:bg-[#fff0ec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781719]"
        disabled
        title="Downloads will be available when course files are connected."
        type="button"
      >
        <ArrowDownToLine aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

function NotificationRow({
  notification,
}: {
  notification: StudentNotification;
}) {
  return (
    <div className="flex gap-3 py-4 first:pt-3">
      <span
        className={`mt-1.5 size-2 shrink-0 rounded-full ${
          notification.unread ? "bg-[#781719]" : "bg-[#d6c7c2]"
        }`}
      />
      <div className="min-w-0">
        <p className="text-xs font-semibold leading-5">{notification.title}</p>
        <p className="mt-0.5 text-[11px] leading-5 text-[#806b64]">
          {notification.description}
        </p>
        <p className="mt-1 text-[10px] text-[#a18a83]">{notification.time}</p>
      </div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-[112px] items-center justify-center rounded-2xl border border-dashed border-[#e8d5cf] bg-white/60 px-5 py-7 text-center">
      <div>
        <div className="mx-auto flex size-9 items-center justify-center rounded-full bg-[#fff0ec] text-[#9a6760]">
          <FileText aria-hidden="true" className="size-4" />
        </div>
        <p className="mt-2 text-xs leading-5 text-[#806b64]">{message}</p>
      </div>
    </div>
  );
}

function InfoLine({
  children,
  label,
  value,
}: {
  children?: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[#8a746e]">{label}</span>
      <span className="flex items-center gap-1.5 font-semibold text-[#4a3631]">
        {children}
        {value}
      </span>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-[#f3e7e3] py-4 last:border-b-0">
      <p className="text-[11px] font-medium text-[#8a746e]">{label}</p>
      <p className="mt-1.5 break-words text-sm font-semibold text-[#44322d]">
        {value}
      </p>
    </div>
  );
}
