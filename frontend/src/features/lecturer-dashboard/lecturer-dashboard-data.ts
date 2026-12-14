import { z } from "zod";
import { apiRequest } from "@/services/api-client";

const lecturerDashboardDataSchema = z.object({
    profile: z.object({
        fullName: z.string(),
        title: z.string(),
        department: z.string(),
        email: z.email(),
        office: z.string(),
    }),
    courses: z.array(
        z.object({
            code: z.string(),
            name: z.string(),
            department: z.string(),
            status: z.enum(["Ongoing / Active", "Upcoming", "Completed"]),
            studentCount: z.number(),
            lessonsPerWeek: z.number(),
        }),
    ),
    students: z.array(
        z.object({
            studentId: z.string(),
            fullName: z.string(),
            courseCode: z.string(),
            courseName: z.string(),
            attendance: z.number(),
            progress: z.number(),
            status: z.enum(["Active", "At Risk", "Inactive"]),
            email: z.email(),
        }),
    ),
    classes: z.array(
        z.object({
            courseCode: z.string(),
            courseName: z.string(),
            date: z.string(),
            time: z.string(),
            location: z.string(),
        }),
    ),
    activities: z.array(
        z.object({
            description: z.string(),
            time: z.string(),
        }),
    ),
    totalStudents: z.number(),
    newStudentsThisWeek: z.number(),
    pendingSubmissions: z.number(),
});

const lecturerDashboardResponseSchema = z.object({
    success: z.literal(true),
    message: z.string(),
    data: lecturerDashboardDataSchema,
});

export type LecturerDashboardData = z.infer<typeof lecturerDashboardDataSchema>;
export type LecturerStudent = LecturerDashboardData["students"][number];

export const mockLecturerDashboardData: LecturerDashboardData = {
    profile: {
        fullName: "Dr. K. Perera",
        title: "Senior Lecturer",
        department: "Department of Information Technology",
        email: "k.perera@ati.ac.lk",
        office: "Room 204, IT Block",
    },
    courses: [
        {
            code: "IT2204",
            name: "Web Application Development",
            department: "Information Technology",
            status: "Ongoing / Active",
            studentCount: 42,
            lessonsPerWeek: 2,
        },
        {
            code: "IT2208",
            name: "Database Management Systems",
            department: "Information Technology",
            status: "Ongoing / Active",
            studentCount: 38,
            lessonsPerWeek: 1,
        },
        {
            code: "IT2212",
            name: "Computer Networks & Security",
            department: "Information Technology",
            status: "Ongoing / Active",
            studentCount: 43,
            lessonsPerWeek: 2,
        },
    ],
    students: [
        {
            studentId: "NAV/HNDIT/2025/001",
            fullName: "Saman Karuna",
            courseCode: "IT2204",
            courseName: "Web Application Development",
            attendance: 92,
            progress: 85,
            status: "Active",
            email: "saman.karuna@student.ati.ac.lk",
        },
        {
            studentId: "NAV/HNDIT/2025/011",
            fullName: "Heman Baruna",
            courseCode: "IT2208",
            courseName: "Database Management Systems",
            attendance: 88,
            progress: 79,
            status: "Active",
            email: "heman.baruna@student.ati.ac.lk",
        },
        {
            studentId: "NAV/HNDIT/2025/025",
            fullName: "Samara Perera",
            courseCode: "IT2204",
            courseName: "Web Application Development",
            attendance: 95,
            progress: 90,
            status: "Active",
            email: "samara.perera@student.ati.ac.lk",
        },
        {
            studentId: "NAV/HNDIT/2025/039",
            fullName: "Analia Karuna",
            courseCode: "IT2212",
            courseName: "Computer Networks & Security",
            attendance: 74,
            progress: 66,
            status: "At Risk",
            email: "analia.karuna@student.ati.ac.lk",
        },
        {
            studentId: "NAV/HNDIT/2025/044",
            fullName: "Nimesh Silva",
            courseCode: "IT2208",
            courseName: "Database Management Systems",
            attendance: 81,
            progress: 72,
            status: "Active",
            email: "nimesh.silva@student.ati.ac.lk",
        },
        {
            studentId: "NAV/HNDIT/2025/052",
            fullName: "Dinithi Fernando",
            courseCode: "IT2212",
            courseName: "Computer Networks & Security",
            attendance: 63,
            progress: 58,
            status: "At Risk",
            email: "dinithi.fernando@student.ati.ac.lk",
        },
    ],
    classes: [
        {
            courseCode: "IT2204",
            courseName: "Web Application Development",
            date: "Today",
            time: "10:30 AM – 12:30 PM",
            location: "Lab 02",
        },
        {
            courseCode: "IT2208",
            courseName: "Database Management Systems",
            date: "Today",
            time: "02:30 PM – 04:30 PM",
            location: "Lecture Hall 12",
        },
        {
            courseCode: "IT2212",
            courseName: "Computer Networks & Security",
            date: "Tomorrow",
            time: "08:30 AM – 10:30 AM",
            location: "Lab 02",
        },
    ],
    activities: [
        { description: "Kavindu Perera submitted Lab Sheet 05 (IT2204)", time: "20 mins ago" },
        { description: "Attendance marked for IT2208 Lecture 10", time: "2 hours ago" },
        { description: "Lecture slide uploaded for Week 12: DBMS IT2208", time: "Yesterday" },
    ],
    totalStudents: 142,
    newStudentsThisWeek: 8,
    pendingSubmissions: 24,
};

export async function getLecturerDashboardData(): Promise<LecturerDashboardData> {
    return mockLecturerDashboardData;
}

export async function getLecturerDashboardDataFromApi(): Promise<LecturerDashboardData> {
    const response = await apiRequest<unknown>("/lecturers/me/dashboard");
    const parsed = lecturerDashboardResponseSchema.safeParse(response);
    if (!parsed.success) {
        throw new Error("The lecturer dashboard API returned an invalid response.");
    }
    return parsed.data.data;
}