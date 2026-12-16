"use client";

import { useState } from "react";
import { Search, UserRound, X } from "lucide-react";
import type { LecturerDashboardData, LecturerStudent } from "../lecturer-dashboard-data";

export function LecturerStudentTable({
    students,
    courses,
    totalStudents,
    compact = false,
}: {
    students: LecturerDashboardData["students"];
    courses: LecturerDashboardData["courses"];
    totalStudents: number;
    compact?: boolean;
}) {
    const [query, setQuery] = useState("");
    const [courseCode, setCourseCode] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedStudent, setSelectedStudent] = useState<LecturerStudent | null>(null);

    const normalizedQuery = query.trim().toLowerCase();
    const filteredStudents = students.filter((student) => {
        const matchesQuery =
            !normalizedQuery ||
            `${student.fullName} ${student.studentId} ${student.courseName}`
                .toLowerCase()
                .includes(normalizedQuery);
        const matchesStatus = statusFilter === "all" || student.status === statusFilter;
        return matchesQuery && matchesStatus && (courseCode === "all" || student.courseCode === courseCode);
    });

    const visibleStudents = compact ? filteredStudents.slice(0, 4) : filteredStudents;

    return (
        <>
            <div className="mb-3 flex flex-col gap-2 sm:flex-row">
                <label className="relative min-w-0 flex-1">
                    <span className="sr-only">Search students by name, ID, or course</span>
                    <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a28d86]" />
                    <input
                        className="h-10 w-full rounded-lg border border-[#eadbd7] bg-white pl-9 pr-3 text-sm text-[#302522] outline-none placeholder:text-[#a28d86] focus:border-[#781719] focus:ring-2 focus:ring-[#781719]/10"
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search students by name, ID, or course..."
                        type="search"
                        value={query}
                    />
                </label>
                <label className="sr-only" htmlFor="lecturer-student-course">
                    Filter students by course
                </label>
                <select
                    className="h-10 rounded-lg border border-[#eadbd7] bg-white px-3 text-sm text-[#52413d] outline-none focus:border-[#781719] focus:ring-2 focus:ring-[#781719]/10"
                    id="lecturer-student-course"
                    onChange={(event) => setCourseCode(event.target.value)}
                    value={courseCode}
                >
                    <option value="all">All courses</option>
                    {courses.map((course) => (
                        <option key={course.code} value={course.code}>
                            {course.code}
                        </option>
                    ))}
                </select>
                <label className="sr-only" htmlFor="lecturer-student-status">
                    Filter students by attendance status
                </label>
                <select
                    className="h-10 rounded-lg border border-[#eadbd7] bg-white px-3 text-sm text-[#52413d] outline-none focus:border-[#781719] focus:ring-2 focus:ring-[#781719]/10"
                    id="lecturer-student-status"
                    onChange={(event) => setStatusFilter(event.target.value)}
                    value={statusFilter}
                >
                    <option value="all">All statuses</option>
                    <option value="Active">Active</option>
                    <option value="At Risk">At risk</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#eadbd7]">
                <table className="w-full min-w-175 border-collapse text-left text-xs">
                    <thead className="bg-[#fff8f6] text-[10px] font-semibold uppercase tracking-wide text-[#826f69]">
                        <tr>
                            <th className="px-3 py-3">Student name &amp; ID</th>
                            <th className="px-3 py-3">Course</th>
                            <th className="px-3 py-3">Attendance</th>
                            <th className="px-3 py-3">Overall progress</th>
                            <th className="px-3 py-3">Status</th>
                            <th className="px-3 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f1e7e3] bg-white">
                        {visibleStudents.map((student) => (
                            <tr className="text-[#4d403c]" key={student.studentId}>
                                <td className="px-3 py-2.5">
                                    <div className="flex min-w-42.5 items-center gap-2.5">
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#e4d8d4] bg-[#faf7f6] text-[#927e78]">
                                            <UserRound aria-hidden="true" className="size-4" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block truncate font-medium text-[#302522]">{student.fullName}</span>
                                            <span className="block truncate text-[10px] text-[#8d7b75]">{student.studentId}</span>
                                        </span>
                                    </div>
                                </td>
                                <td className="px-3 py-2.5">
                                    <span className="block font-medium text-[#40322f]">{student.courseCode}</span>
                                    <span className="block max-w-47.5 truncate text-[10px] text-[#8d7b75]">{student.courseName}</span>
                                </td>
                                <td className="px-3 py-2.5">{student.attendance}%</td>
                                <td className="px-3 py-2.5">{student.progress}%</td>
                                <td className="px-3 py-2.5">
                                    <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${student.status === "At Risk" ? "bg-[#fff0d6] text-[#8b5a00]" : student.status === "Inactive" ? "bg-[#f0eeee] text-[#655d59]" : "bg-[#e7f5e9] text-[#337440]"}`}>
                                        {student.status}
                                    </span>
                                </td>
                                <td className="px-3 py-2.5 text-right">
                                    <button
                                        className="rounded border border-[#d9d0cd] px-2.5 py-1.5 font-medium text-[#574944] transition hover:border-[#781719] hover:text-[#781719] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781719]"
                                        onClick={() => setSelectedStudent(student)}
                                        type="button"
                                    >
                                        View profile
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {visibleStudents.length === 0 && (
                            <tr>
                                <td className="px-4 py-10 text-center text-sm text-[#826f69]" colSpan={6}>
                                    No students match your search. Try another name, ID, or course.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <p className="mt-3 text-xs text-[#8d7b75]">
                Showing {visibleStudents.length} of {totalStudents} students
                {filteredStudents.length !== students.length ? ` · ${filteredStudents.length} in this sample match your filters` : ""}
            </p>

            {selectedStudent && (
                <StudentProfileDialog
                    onClose={() => setSelectedStudent(null)}
                    student={selectedStudent}
                />
            )}
        </>
    );
}

function StudentProfileDialog({
    student,
    onClose,
}: {
    student: LecturerStudent;
    onClose: () => void;
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211413]/45 p-4"
            onClick={onClose}
        >
            <section
                aria-labelledby="student-profile-title"
                aria-modal="true"
                className="w-full max-w-md rounded-xl border border-[#eadbd7] bg-white p-5 shadow-xl"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <span className="flex size-12 items-center justify-center rounded-full bg-[#fff0ec] text-[#781719]">
                            <UserRound aria-hidden="true" className="size-6" />
                        </span>
                        <div>
                            <h2 className="font-semibold text-[#302522]" id="student-profile-title">{student.fullName}</h2>
                            <p className="mt-0.5 text-xs text-[#826f69]">{student.studentId}</p>
                        </div>
                    </div>
                    <button
                        aria-label="Close student profile"
                        className="rounded p-1 text-[#826f69] hover:bg-[#fff3f1] hover:text-[#781719]"
                        onClick={onClose}
                        type="button"
                    >
                        <X aria-hidden="true" className="size-4" />
                    </button>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-[#f1e7e3] py-4 text-sm">
                    <div className="col-span-2">
                        <dt className="text-xs text-[#8d7b75]">Course</dt>
                        <dd className="mt-1 font-medium text-[#40322f]">{student.courseCode} · {student.courseName}</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-[#8d7b75]">Attendance</dt>
                        <dd className="mt-1 font-semibold text-[#302522]">{student.attendance}%</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-[#8d7b75]">Course progress</dt>
                        <dd className="mt-1 font-semibold text-[#302522]">{student.progress}%</dd>
                    </div>
                    <div className="col-span-2">
                        <dt className="text-xs text-[#8d7b75]">Email</dt>
                        <dd className="mt-1 break-all font-medium text-[#781719]">
                            <a href={`mailto:${student.email}`}>{student.email}</a>
                        </dd>
                    </div>
                </dl>
                <div className="mt-4 flex justify-end">
                    <button
                        className="rounded-lg bg-[#781719] px-4 py-2 text-sm font-semibold text-white hover:bg-[#650c0f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#781719]"
                        onClick={onClose}
                        type="button"
                    >
                        Done
                    </button>
                </div>
            </section>
        </div>
    );
}