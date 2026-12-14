export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  iconName: "students" | "lecturers" | "notes" | "departments";
}

export interface AcademicModule {
  id: string;
  code: string;
  title: string;
  department: "HNDIT" | "HNDE" | "HNDM";
  semester: string;
  lecturer: string;
  notesCount: number;
  studentsCount: number;
  status: "Active" | "Draft";
}

export interface LectureNoteItem {
  id: string;
  title: string;
  moduleCode: string;
  department: "HNDIT" | "HNDE" | "HNDM";
  uploadedBy: string;
  fileType: "PDF" | "SLIDES" | "LAB";
  uploadedAt: string;
  status: "Published" | "Pending Review";
}

export const MOCK_STATS: DashboardStat[] = [
  {
    id: "stat-1",
    label: "Total Enrolled Students",
    value: "1,248",
    change: "+12% from last semester",
    trend: "up",
    iconName: "students",
  },
  {
    id: "stat-2",
    label: "Active Lecturers",
    value: "46",
    change: "Across 3 departments",
    trend: "neutral",
    iconName: "lecturers",
  },
  {
    id: "stat-3",
    label: "Lecture Notes & Labs",
    value: "384",
    change: "+28 uploaded this week",
    trend: "up",
    iconName: "notes",
  },
  {
    id: "stat-4",
    label: "Active Courses",
    value: "32",
    change: "Semester II · 2026",
    trend: "neutral",
    iconName: "departments",
  },
];

export const MOCK_MODULES: AcademicModule[] = [
  {
    id: "mod-1",
    code: "HNDIT2034",
    title: "System Analysis and Design",
    department: "HNDIT",
    semester: "Semester II",
    lecturer: "Mr. K. Perera",
    notesCount: 18,
    studentsCount: 145,
    status: "Active",
  },
  {
    id: "mod-2",
    code: "HNDIT2042",
    title: "Web Application Development",
    department: "HNDIT",
    semester: "Semester II",
    lecturer: "Ms. N. Silva",
    notesCount: 24,
    studentsCount: 145,
    status: "Active",
  },
  {
    id: "mod-3",
    code: "HNDE2012",
    title: "Power Systems & Electrical Machines",
    department: "HNDE",
    semester: "Semester II",
    lecturer: "Eng. R. Jayawardena",
    notesCount: 15,
    studentsCount: 110,
    status: "Active",
  },
  {
    id: "mod-4",
    code: "HNDM2021",
    title: "Financial & Management Accounting",
    department: "HNDM",
    semester: "Semester II",
    lecturer: "Mrs. S. Bandara",
    notesCount: 12,
    studentsCount: 180,
    status: "Draft",
  },
];

export const MOCK_RECENT_NOTES: LectureNoteItem[] = [
  {
    id: "note-1",
    title: "Week 06 - UML Use Case & Sequence Diagrams",
    moduleCode: "HNDIT2034",
    department: "HNDIT",
    uploadedBy: "Mr. K. Perera",
    fileType: "PDF",
    uploadedAt: "2 hours ago",
    status: "Published",
  },
  {
    id: "note-2",
    title: "Lab Sheet 04 - REST API Integration in Next.js",
    moduleCode: "HNDIT2042",
    department: "HNDIT",
    uploadedBy: "Ms. N. Silva",
    fileType: "LAB",
    uploadedAt: "5 hours ago",
    status: "Published",
  },
  {
    id: "note-3",
    title: "Three-Phase Transformer Load Analysis",
    moduleCode: "HNDE2012",
    department: "HNDE",
    uploadedBy: "Eng. R. Jayawardena",
    fileType: "SLIDES",
    uploadedAt: "1 day ago",
    status: "Pending Review",
  },
  {
    id: "note-4",
    title: "Cost-Volume-Profit Analysis Case Study",
    moduleCode: "HNDM2021",
    department: "HNDM",
    uploadedBy: "Mrs. S. Bandara",
    fileType: "PDF",
    uploadedAt: "2 days ago",
    status: "Published",
  },
];