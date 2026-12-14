import { z } from "zod";
import { apiRequest } from "@/services/api-client";

export type StudentProfile = {
  studentId: string;
  fullName: string;
  email: string;
  department: string;
  course: string;
  enrollmentDate: string;
  accountStatus: "Active" | "Pending" | "Inactive";
};

export type StudentCourse = {
  code: string;
  name: string;
  lecturer: string;
  noteCount: number;
  category: "Lecture slides" | "Lab guides";
  updated: string;
  color: string;
};

export type UpcomingClass = {
  courseCode: string;
  courseName: string;
  date: string;
  time: string;
  location: string;
  lecturer: string;
};

export type LearningMaterial = {
  courseCode: string;
  title: string;
  kind: "PDF" | "DOC";
  size: string;
  uploaded: string;
};

export type StudentNotification = {
  title: string;
  description: string;
  time: string;
  unread: boolean;
};

export type AttendanceSummary = {
  attended: number;
  total: number;
  percentage: number;
  recent: { courseCode: string; courseName: string; attended: number; total: number }[];
};

export type StudentDashboardData = {
  profile: StudentProfile;
  courses: StudentCourse[];
  upcomingClasses: UpcomingClass[];
  materials: LearningMaterial[];
  notifications: StudentNotification[];
  attendance: AttendanceSummary;
};

export const mockStudentDashboardData: StudentDashboardData = {
  profile: {
    studentId: "NAV/HNDIT/2024/042",
    fullName: "Kavindu Perera",
    email: "kavindu.perera@ati.ac.lk",
    department: "Information Technology",
    course: "Higher National Diploma in Information Technology",
    enrollmentDate: "September 02, 2024",
    accountStatus: "Active",
  },
  courses: [
    {
      code: "IT2204",
      name: "Web Application Development",
      lecturer: "Mr. S. Rajapaksha",
      noteCount: 14,
      category: "Lecture slides",
      updated: "Today · Week 12",
      color: "rose",
    },
    {
      code: "IT2208",
      name: "Database Management Systems",
      lecturer: "Ms. N. Jayasinghe",
      noteCount: 11,
      category: "Lecture slides",
      updated: "Yesterday · Week 10",
      color: "amber",
    },
    {
      code: "IT2212",
      name: "Computer Networks & Security",
      lecturer: "Mr. D. Bandara",
      noteCount: 16,
      category: "Lab guides",
      updated: "Dec 1 · Lab 06",
      color: "blue",
    },
    {
      code: "IT2216",
      name: "Software Engineering",
      lecturer: "Ms. T. Fernando",
      noteCount: 7,
      category: "Lecture slides",
      updated: "Nov 28 · UML Pack",
      color: "green",
    },
  ],
  upcomingClasses: [
    {
      courseCode: "IT2204",
      courseName: "Web Application Development",
      date: "Today",
      time: "09:00 – 11:00",
      location: "Lecture Hall 02",
      lecturer: "Mr. S. Rajapaksha",
    },
    {
      courseCode: "IT2208",
      courseName: "Database Management Systems",
      date: "Today",
      time: "13:00 – 15:00",
      location: "Computer Lab 01",
      lecturer: "Ms. N. Jayasinghe",
    },
    {
      courseCode: "IT2212",
      courseName: "Computer Networks & Security",
      date: "Tomorrow",
      time: "10:00 – 12:00",
      location: "Lecture Hall 04",
      lecturer: "Mr. D. Bandara",
    },
    {
      courseCode: "IT2216",
      courseName: "Software Engineering",
      date: "Fri, Dec 18",
      time: "08:30 – 10:30",
      location: "Lecture Hall 01",
      lecturer: "Ms. T. Fernando",
    },
  ],
  materials: [
    {
      courseCode: "IT2204",
      title: "Week 12: REST API Slides",
      kind: "PDF",
      size: "2.4 MB",
      uploaded: "Today",
    },
    {
      courseCode: "IT2208",
      title: "Normalization & ER Guide",
      kind: "PDF",
      size: "1.8 MB",
      uploaded: "Yesterday",
    },
    {
      courseCode: "IT2212",
      title: "Lab 06: Subnetting Sheet",
      kind: "PDF",
      size: "940 KB",
      uploaded: "Dec 1",
    },
    {
      courseCode: "IT2216",
      title: "UML Diagrams Workshop",
      kind: "DOC",
      size: "1.2 MB",
      uploaded: "Nov 28",
    },
  ],
  notifications: [
    {
      title: "New lecture notes added",
      description: "Week 12: REST API Slides · Web Application Development",
      time: "10 minutes ago",
      unread: true,
    },
    {
      title: "Class reminder",
      description: "Database Management Systems starts today at 1:00 PM.",
      time: "1 hour ago",
      unread: true,
    },
    {
      title: "Lab guide shared",
      description: "Lab 06: Subnetting Sheet is ready to view.",
      time: "Yesterday",
      unread: false,
    },
  ],
  attendance: {
    attended: 46,
    total: 50,
    percentage: 92,
    recent: [
      { courseCode: "IT2204", courseName: "Web Application Development", attended: 12, total: 13 },
      { courseCode: "IT2208", courseName: "Database Management Systems", attended: 11, total: 12 },
      { courseCode: "IT2212", courseName: "Computer Networks & Security", attended: 10, total: 11 },
      { courseCode: "IT2216", courseName: "Software Engineering", attended: 13, total: 14 },
    ],
  },
};

const dashboardEnvelopeSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  data: z.object({
    profile: z.object({
      studentId: z.string(),
      fullName: z.string(),
      email: z.email(),
      department: z.string(),
      course: z.string(),
      enrollmentDate: z.string(),
      accountStatus: z.enum(["Active", "Pending", "Inactive"]),
    }),
    courses: z.array(
      z.object({
        code: z.string(),
        name: z.string(),
        lecturer: z.string(),
        noteCount: z.number(),
        category: z.enum(["Lecture slides", "Lab guides"]),
        updated: z.string(),
        color: z.string(),
      }),
    ),
    upcomingClasses: z.array(
      z.object({
        courseCode: z.string(),
        courseName: z.string(),
        date: z.string(),
        time: z.string(),
        location: z.string(),
        lecturer: z.string(),
      }),
    ),
    materials: z.array(
      z.object({
        courseCode: z.string(),
        title: z.string(),
        kind: z.enum(["PDF", "DOC"]),
        size: z.string(),
        uploaded: z.string(),
      }),
    ),
    notifications: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        time: z.string(),
        unread: z.boolean(),
      }),
    ),
    attendance: z.object({
      attended: z.number(),
      total: z.number(),
      percentage: z.number(),
      recent: z.array(
        z.object({
          courseCode: z.string(),
          courseName: z.string(),
          attended: z.number(),
          total: z.number(),
        }),
      ),
    }),
  }),
  meta: z.unknown(),
});

export async function getStudentDashboardData(): Promise<StudentDashboardData> {
  return mockStudentDashboardData;
}

export async function getStudentDashboardDataFromApi(): Promise<StudentDashboardData> {
  const response = await apiRequest<unknown>("/students/me/dashboard");
  const parsed = dashboardEnvelopeSchema.safeParse(response);
  if (!parsed.success) {
    throw new Error("The student dashboard API returned an invalid response.");
  }
  return parsed.data.data;
}
