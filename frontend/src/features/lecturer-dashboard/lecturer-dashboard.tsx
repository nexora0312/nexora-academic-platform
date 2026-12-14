import Link from "next/link";
import type { ReactNode } from "react";
import {
    Activity,
    ArrowRight,
    Bell,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock3,
    FileText,
    GraduationCap,
    LayoutDashboard,
    MapPin,
    Users,
    UserRound,
} from "lucide-react";
import { AccountControls } from "@/features/auth/components/account-controls";
import { LecturerStudentTable } from "./components/lecturer-student-table";
import type { LecturerDashboardData } from "./lecturer-dashboard-data";

export const lecturerSections = [
    { slug: "", label: "Overview", icon: LayoutDashboard },
    { slug: "courses", label: "Assigned Courses", icon: BookOpen },
    { slug: "students", label: "Student Summary", icon: Users },
    { slug: "classes", label: "Upcoming Classes", icon: CalendarDays },
    { slug: "activities", label: "Recent Activities", icon: Activity },
    { slug: "profile", label: "Profile", icon: UserRound },
] as const;

export type LecturerSection = "" | (typeof lecturerSections)[number]["slug"];

export function LecturerDashboard({
    data,
    section,
}: {
    data: LecturerDashboardData;
    section: LecturerSection;
}) {
    const activeSection = lecturerSections.find((item) => item.slug === section);

    return (
        <div className="min-h-screen bg-[#fff3f1] text-[#302522]">
            <header className="sticky top-0 z-30 border-b-[3px] border-[#e4bb22] bg-[#781719] text-white shadow-sm">
                <div className="mx-auto flex h-15.5 max-w-375 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                    <Link className="flex min-w-0 items-center gap-2.5" href="/lecturer">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-[#f2c723] bg-white text-[#781719]">
                            <GraduationCap aria-hidden="true" className="size-5" />
                        </span>
                        <span className="truncate text-xs font-bold sm:text-sm">ATI Nawalapitiya</span>
                    </Link>

                    <nav aria-label="Lecturer dashboard" className="hidden items-center gap-1 xl:flex">
                        {lecturerSections.map(({ slug, label, icon: Icon }) => {
                            const href = slug ? `/lecturer/${slug}` : "/lecturer";
                            const active = section === slug;
                            return (
                                <Link
                                    aria-current={active ? "page" : undefined}
                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-2 text-[11px] font-medium transition ${active ? "bg-[#5f0d10] text-white" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
                                    href={href}
                                    key={slug || "overview"}
                                >
                                    <Icon aria-hidden="true" className="size-3.5" />
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <Link
                            aria-label="Recent activities"
                            className="relative flex size-8 items-center justify-center rounded-full hover:bg-white/10"
                            href="/lecturer/activities"
                        >
                            <Bell aria-hidden="true" className="size-4" />
                            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#f2c723]" />
                        </Link>
                        <Link
                            className="flex max-w-37.5 items-center gap-2 rounded-full border border-[#e4bb22]/40 bg-[#650c0f] py-1 pl-1 pr-2.5 transition hover:bg-[#5a090c]"
                            href="/lecturer/profile"
                        >
                            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#e8bd22] text-[10px] font-bold text-[#4c1112]">KP</span>
                            <span className="hidden truncate text-[10px] font-semibold sm:block">Kavindu Perera</span>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-375 px-4 pb-10 pt-4 sm:px-6 sm:pt-5 lg:px-8">
                <nav aria-label="Lecturer dashboard sections" className="mb-4 overflow-x-auto xl:hidden">
                    <div className="flex min-w-max gap-1.5 pb-1">
                        {lecturerSections.map(({ slug, label, icon: Icon }) => {
                            const href = slug ? `/lecturer/${slug}` : "/lecturer";
                            const active = section === slug;
                            return (
                                <Link
                                    aria-current={active ? "page" : undefined}
                                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-medium ${active ? "border-[#781719] bg-[#781719] text-white" : "border-[#eadbd7] bg-white text-[#725e58] hover:border-[#cda7a1]"}`}
                                    href={href}
                                    key={slug || "overview"}
                                >
                                    <Icon aria-hidden="true" className="size-3.5" />
                                    {label}
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-[#f0cbc3] bg-[#fff0ec] px-2.5 py-1 text-[10px] font-semibold text-[#6d1a1b]">
                            <span className="size-1.5 rounded-full bg-[#781719]" />
                            Semester II · {data.profile.department}
                        </p>
                        <h1 className="text-[22px] font-bold leading-tight text-[#2e211f] sm:text-[26px]">
                            {section === "" ? `Welcome back, ${data.profile.fullName}` : activeSection?.label}
                        </h1>
                        <p className="mt-1 text-xs text-[#796660]">
                            {section === "" ? "Manage your modules, students, and schedules." : sectionDescription(section)}
                        </p>
                    </div>
                    <Link
                        className="inline-flex items-center gap-2 rounded-lg bg-[#781719] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#650c0f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781719]"
                        href="/lecturer/courses"
                    >
                        <BookOpen aria-hidden="true" className="size-3.5" />
                        <span>Manage Courses / Classes</span>
                    </Link>
                </div>

                {section === "" && <Overview data={data} />}
                {section === "courses" && <CoursesView data={data} />}
                {section === "students" && <StudentsView data={data} />}
                {section === "classes" && <ClassesView data={data} />}
                {section === "activities" && <ActivitiesView data={data} />}
                {section === "profile" && <ProfileView data={data} />}
            </main>
        </div>
    );
}

function sectionDescription(section: LecturerSection) {
    const descriptions: Record<LecturerSection, string> = {
        "": "Manage your modules, students, and schedules.",
        courses: "Course assignments, departments, and teaching status.",
        students: "Search and review students enrolled in your courses.",
        classes: "Your teaching schedule for today and tomorrow.",
        activities: "The latest updates across your courses.",
        profile: "Your lecturer account and contact information.",
    };
    return descriptions[section];
}

function Overview({ data }: { data: LecturerDashboardData }) {
    return (
        <>
            <div className="mb-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={BookOpen} label="Assigned Courses" value={`${data.courses.length} Active`} detail={data.courses.map((course) => course.code).join(", ")} href="/lecturer/courses" />
                <StatCard icon={Users} label="Total Students" value={`${data.totalStudents} Enrolled`} detail={`+${data.newStudentsThisWeek} new this week`} href="/lecturer/students" />
                <StatCard icon={CalendarDays} label="Upcoming Classes" value={`${data.classes.length} Scheduled`} detail="Today & tomorrow" href="/lecturer/classes" />
                <StatCard icon={FileText} label="Pending Grading" value={`${data.pendingSubmissions} Submissions`} detail="Lab sheets & quizzes" href="/lecturer/activities" />
            </div>

            <div className="grid items-start gap-3 xl:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.78fr)]">
                <div className="space-y-3">
                    <Panel
                        actionHref="/lecturer/courses"
                        actionLabel="All courses"
                        title="Assigned Courses"
                    >
                        {data.courses.length ? (
                            <div className="grid gap-2.5 sm:grid-cols-2 2xl:grid-cols-3">
                                {data.courses.slice(0, 3).map((course) => <CourseCard course={course} key={course.code} />)}
                            </div>
                        ) : <EmptyState message="Your assigned courses will appear here." />}
                    </Panel>
                    <Panel actionHref="/lecturer/students" actionLabel="View all students" title="Student Summary">
                        {data.students.length ? (
                            <LecturerStudentTable courses={data.courses} students={data.students} totalStudents={data.totalStudents} compact />
                        ) : <EmptyState message="Students enrolled in your courses will appear here." />}
                    </Panel>
                </div>

                <div className="space-y-3">
                    <Panel actionHref="/lecturer/classes" actionLabel="Full schedule" title="Upcoming Classes (Today & Tomorrow)">
                        {data.classes.length ? <ClassList classes={data.classes.slice(0, 3)} /> : <EmptyState message="There are no upcoming classes scheduled." />}
                    </Panel>
                    <Panel actionHref="/lecturer/activities" actionLabel="All activities" title="Recent Activities">
                        {data.activities.length ? <ActivityList activities={data.activities.slice(0, 3)} /> : <EmptyState message="Recent course activity will appear here." />}
                    </Panel>
                    <ProfileSummary profile={data.profile} />
                </div>
            </div>
        </>
    );
}

function StatCard({
    icon: Icon,
    label,
    value,
    detail,
    href,
}: {
    icon: typeof BookOpen;
    label: string;
    value: string;
    detail: string;
    href: string;
}) {
    return (
        <Link className="group min-w-0 rounded-xl border border-[#f0e2de] bg-white px-3.5 py-3 transition hover:border-[#d9b8b2]" href={href}>
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#796660]">
                <span className="flex min-w-0 items-center gap-1.5 truncate"><Icon aria-hidden="true" className="size-3.5 shrink-0 text-[#781719]" />{label}</span>
                <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-[#781719] transition group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1 text-lg font-bold leading-tight text-[#302522]">{value}</p>
            <p className="mt-1 truncate text-[10px] text-[#8d7b75]">{detail}</p>
        </Link>
    );
}

function Panel({
    title,
    actionHref,
    actionLabel,
    children,
}: {
    title: string;
    actionHref?: string;
    actionLabel?: string;
    children: ReactNode;
}) {
    return (
        <section className="min-w-0 rounded-xl border border-[#f1e2de] bg-white p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="text-sm font-bold text-[#302522]">{title}</h2>
                {actionHref && actionLabel && (
                    <Link className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#781719] hover:underline" href={actionHref}>
                        {actionLabel}<ArrowRight aria-hidden="true" className="size-3" />
                    </Link>
                )}
            </div>
            {children}
        </section>
    );
}

function CourseCard({ course }: { course: LecturerDashboardData["courses"][number] }) {
    return (
        <article className="flex min-h-37.5 flex-col rounded-xl border border-[#eadbd7] p-3">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="rounded-full bg-[#fff0ec] px-2 py-1 text-[9px] font-bold text-[#781719]">{course.code}</span>
                <span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${course.status === "Ongoing / Active" ? "bg-[#e7f5e9] text-[#337440]" : "bg-[#fff0d6] text-[#8b5a00]"}`}>{course.status}</span>
            </div>
            <h3 className="mt-2 text-sm font-bold leading-snug text-[#302522]">{course.name}</h3>
            <p className="mt-1 truncate text-[10px] text-[#796660]">{course.department} Department</p>
            <div className="mt-auto flex items-center justify-between pt-3 text-[10px] text-[#8d7b75]">
                <span>{course.studentCount} Students</span>
                <span>{course.lessonsPerWeek} Lessons / wk</span>
            </div>
            <Link className="mt-2 inline-flex items-center justify-center rounded-md border border-[#8d8581] px-3 py-1.5 text-xs font-medium text-[#514744] transition hover:border-[#781719] hover:text-[#781719]" href="/lecturer/students">
                View Students
            </Link>
        </article>
    );
}

function ClassList({ classes }: { classes: LecturerDashboardData["classes"] }) {
    return (
        <ul className="space-y-2">
            {classes.map((classItem) => (
                <li className="rounded-lg border-l-[3px] border-[#781719] bg-[#fff5f3] px-3 py-2.5" key={`${classItem.courseCode}-${classItem.date}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#796660]">
                        <span className="inline-flex items-center gap-1"><Clock3 aria-hidden="true" className="size-3" />{classItem.date}, {classItem.time}</span>
                        <span className="rounded-full bg-[#e7f5e9] px-2 py-0.5 text-[9px] font-semibold text-[#337440]">Ongoing / Next</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#302522]">{classItem.courseCode} {classItem.courseName}</p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#796660]"><MapPin aria-hidden="true" className="size-3" />{classItem.location}</p>
                </li>
            ))}
        </ul>
    );
}

function ActivityList({ activities }: { activities: LecturerDashboardData["activities"] }) {
    return (
        <ul className="divide-y divide-[#f1e7e3]">
            {activities.map((activity) => (
                <li className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0" key={`${activity.description}-${activity.time}`}>
                    <FileText aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-[#796660]" />
                    <p className="min-w-0 flex-1 text-[11px] leading-5 text-[#4d403c]">{activity.description}</p>
                    <span className="shrink-0 text-[9px] text-[#8d7b75]">{activity.time}</span>
                </li>
            ))}
        </ul>
    );
}

function ProfileSummary({ profile }: { profile: LecturerDashboardData["profile"] }) {
    return (
        <section className="rounded-xl border border-[#f1e2de] bg-white p-4">
            <h2 className="mb-3 text-sm font-bold text-[#302522]">Lecturer Profile Summary</h2>
            <div className="flex items-center gap-3">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#f3f1f0] text-[#aaa5a2]">
                    <UserRound aria-hidden="true" className="size-9" />
                </span>
                <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#302522]">{profile.fullName}</p>
                    <p className="mt-0.5 text-[10px] text-[#796660]">{profile.title}</p>
                    <p className="mt-0.5 truncate text-[10px] text-[#796660]">{profile.department}</p>
                </div>
            </div>
            <p className="mt-3 truncate border-t border-[#f1e7e3] pt-3 text-[10px] text-[#8d7b75]">Email: {profile.email} · Office: {profile.office}</p>
            <Link className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#781719] hover:underline" href="/lecturer/profile">Edit Profile <ArrowRight aria-hidden="true" className="size-3" /></Link>
        </section>
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="flex min-h-28 flex-col items-center justify-center rounded-lg border border-dashed border-[#eadbd7] bg-[#fffaf9] px-4 text-center">
            <CheckCircle2 aria-hidden="true" className="size-5 text-[#9c8983]" />
            <p className="mt-2 text-xs text-[#796660]">{message}</p>
        </div>
    );
}

function CoursesView({ data }: { data: LecturerDashboardData }) {
    return (
        <Panel title="Assigned Courses">
            {data.courses.length ? (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {data.courses.map((course) => <CourseCard course={course} key={course.code} />)}
                </div>
            ) : <EmptyState message="No courses are assigned to your lecturer account yet." />}
        </Panel>
    );
}

function StudentsView({ data }: { data: LecturerDashboardData }) {
    return (
        <>
            <div className="mb-3 grid gap-2.5 sm:grid-cols-3">
                <StatCard icon={Users} label="Students enrolled" value={String(data.totalStudents)} detail="Across assigned courses" href="/lecturer/students" />
                <StatCard icon={GraduationCap} label="Courses" value={String(data.courses.length)} detail="Currently assigned" href="/lecturer/courses" />
                <StatCard icon={Activity} label="Added this week" value={String(data.newStudentsThisWeek)} detail="New enrolments" href="/lecturer/students" />
            </div>
            <Panel title="Student Summary">
                {data.students.length ? <LecturerStudentTable courses={data.courses} students={data.students} totalStudents={data.totalStudents} /> : <EmptyState message="No student records are available for your courses yet." />}
            </Panel>
        </>
    );
}

function ClassesView({ data }: { data: LecturerDashboardData }) {
    return (
        <Panel title="Upcoming Classes (Today & Tomorrow)">
            {data.classes.length ? <ClassList classes={data.classes} /> : <EmptyState message="There are no upcoming classes scheduled." />}
        </Panel>
    );
}

function ActivitiesView({ data }: { data: LecturerDashboardData }) {
    return (
        <Panel title="Recent Activities">
            {data.activities.length ? <ActivityList activities={data.activities} /> : <EmptyState message="No recent course activities to show." />}
        </Panel>
    );
}

function ProfileView({ data }: { data: LecturerDashboardData }) {
    return (
        <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_320px]">
            <Panel title="Lecturer Profile">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <span className="flex size-20 shrink-0 items-center justify-center rounded-full bg-[#f3f1f0] text-[#aaa5a2]">
                        <UserRound aria-hidden="true" className="size-12" />
                    </span>
                    <div>
                        <h2 className="text-lg font-bold text-[#302522]">{data.profile.fullName}</h2>
                        <p className="mt-1 text-sm text-[#796660]">{data.profile.title}</p>
                        <p className="mt-1 text-sm text-[#796660]">{data.profile.department}</p>
                    </div>
                </div>
                <dl className="mt-5 grid gap-4 border-t border-[#f1e7e3] pt-5 sm:grid-cols-2">
                    <div><dt className="text-xs text-[#8d7b75]">Email address</dt><dd className="mt-1 break-all text-sm font-medium text-[#40322f]">{data.profile.email}</dd></div>
                    <div><dt className="text-xs text-[#8d7b75]">Office</dt><dd className="mt-1 text-sm font-medium text-[#40322f]">{data.profile.office}</dd></div>
                    <div><dt className="text-xs text-[#8d7b75]">Assigned courses</dt><dd className="mt-1 text-sm font-medium text-[#40322f]">{data.courses.length}</dd></div>
                    <div><dt className="text-xs text-[#8d7b75]">Students</dt><dd className="mt-1 text-sm font-medium text-[#40322f]">{data.totalStudents}</dd></div>
                </dl>
            </Panel>
            <Panel title="Account">
                <AccountControls />
            </Panel>
        </div>
    );
}