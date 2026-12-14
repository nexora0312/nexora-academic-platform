export type AdminEntity =
  | "students"
  | "lecturers"
  | "departments"
  | "courses";

export type EntityRecord = Record<string, string>;

export type EntityField = {
  key: string;
  label: string;
  type?: "text" | "email" | "select";
  options?: string[];
  placeholder?: string;
};

export type EntityConfig = {
  title: string;
  singular: string;
  description: string;
  searchLabel: string;
  searchPlaceholder: string;
  fields: EntityField[];
  columns: { key: string; label: string }[];
  filterField?: string;
  filterLabel?: string;
};

const departments = [
  "Information Technology",
  "Business Studies",
  "Engineering",
  "Hospitality",
];

export const entityConfigs: Record<AdminEntity, EntityConfig> = {
  students: {
    title: "Students",
    singular: "student",
    description: "Manage student records, departments, and enrolment status.",
    searchLabel: "Search students",
    searchPlaceholder: "Name, index number, or email",
    filterField: "department",
    filterLabel: "All departments",
    fields: [
      { key: "name", label: "Full name", placeholder: "e.g. Amaya Perera" },
      {
        key: "index",
        label: "Student index number",
        placeholder: "e.g. NAW/IT/2024/042",
      },
      {
        key: "email",
        label: "Email address",
        type: "email",
        placeholder: "student@campus360.lk",
      },
      {
        key: "department",
        label: "Department",
        type: "select",
        options: departments,
      },
      {
        key: "program",
        label: "Program",
        placeholder: "e.g. Higher National Diploma in IT",
      },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: ["Active", "On leave", "Graduated"],
      },
    ],
    columns: [
      { key: "index", label: "Index no." },
      { key: "department", label: "Department" },
      { key: "program", label: "Program" },
      { key: "status", label: "Status" },
    ],
  },
  lecturers: {
    title: "Lecturers",
    singular: "lecturer",
    description: "Manage lecturer profiles and their department assignments.",
    searchLabel: "Search lecturers",
    searchPlaceholder: "Name, email, or department",
    filterField: "department",
    filterLabel: "All departments",
    fields: [
      { key: "name", label: "Full name", placeholder: "e.g. Nimal Fernando" },
      {
        key: "email",
        label: "Email address",
        type: "email",
        placeholder: "lecturer@campus360.lk",
      },
      { key: "title", label: "Position", placeholder: "e.g. Senior Lecturer" },
      {
        key: "department",
        label: "Department",
        type: "select",
        options: departments,
      },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: ["Active", "On leave"],
      },
    ],
    columns: [
      { key: "email", label: "Email" },
      { key: "title", label: "Position" },
      { key: "department", label: "Department" },
      { key: "status", label: "Status" },
    ],
  },
  departments: {
    title: "Departments",
    singular: "department",
    description: "Organize academic departments and their leadership.",
    searchLabel: "Search departments",
    searchPlaceholder: "Department name, code, or head",
    fields: [
      { key: "name", label: "Department name", placeholder: "e.g. Information Technology" },
      { key: "code", label: "Department code", placeholder: "e.g. IT" },
      { key: "head", label: "Head of department", placeholder: "e.g. Nimal Fernando" },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Inactive"],
      },
    ],
    columns: [
      { key: "code", label: "Code" },
      { key: "head", label: "Department head" },
      { key: "studentCount", label: "Students" },
      { key: "status", label: "Status" },
    ],
  },
  courses: {
    title: "Courses",
    singular: "course",
    description: "Manage course details, departments, and course status.",
    searchLabel: "Search courses",
    searchPlaceholder: "Course name, code, or lecturer",
    filterField: "department",
    filterLabel: "All departments",
    fields: [
      { key: "name", label: "Course name", placeholder: "e.g. Web Application Development" },
      { key: "code", label: "Course code", placeholder: "e.g. HNDIT 2204" },
      {
        key: "department",
        label: "Department",
        type: "select",
        options: departments,
      },
      { key: "lecturer", label: "Lecturer", placeholder: "e.g. Nimal Fernando" },
      { key: "credits", label: "Credits", placeholder: "e.g. 3" },
      {
        key: "status",
        label: "Status",
        type: "select",
        options: ["Active", "Draft", "Archived"],
      },
    ],
    columns: [
      { key: "code", label: "Course code" },
      { key: "department", label: "Department" },
      { key: "lecturer", label: "Lecturer" },
      { key: "credits", label: "Credits" },
      { key: "status", label: "Status" },
    ],
  },
};

export const mockEntities: Record<AdminEntity, EntityRecord[]> = {
  students: [
    { name: "Amaya Perera", index: "NAW/IT/2024/042", email: "amaya.perera@campus360.lk", department: "Information Technology", program: "HNDIT", status: "Active" },
    { name: "Kasun Wijesinghe", index: "NAW/BS/2023/018", email: "kasun.w@campus360.lk", department: "Business Studies", program: "HNDBS", status: "Active" },
    { name: "Dinithi Jayawardena", index: "NAW/IT/2024/057", email: "dinithi.j@campus360.lk", department: "Information Technology", program: "HNDIT", status: "Active" },
    { name: "Tharindu Silva", index: "NAW/ENG/2022/031", email: "tharindu.s@campus360.lk", department: "Engineering", program: "HND Engineering", status: "On leave" },
    { name: "Piumi Fernando", index: "NAW/HOS/2023/026", email: "piumi.f@campus360.lk", department: "Hospitality", program: "HND Hospitality", status: "Active" },
    { name: "Sahan Bandara", index: "NAW/IT/2021/011", email: "sahan.b@campus360.lk", department: "Information Technology", program: "HNDIT", status: "Graduated" },
  ],
  lecturers: [
    { name: "Nimal Fernando", email: "nimal.fernando@campus360.lk", title: "Senior Lecturer", department: "Information Technology", status: "Active" },
    { name: "Ishara Peris", email: "ishara.peris@campus360.lk", title: "Lecturer", department: "Business Studies", status: "Active" },
    { name: "Ruwan Jayasinghe", email: "ruwan.j@campus360.lk", title: "Senior Lecturer", department: "Engineering", status: "Active" },
    { name: "Chathuri Silva", email: "chathuri.s@campus360.lk", title: "Lecturer", department: "Hospitality", status: "On leave" },
  ],
  departments: [
    { name: "Information Technology", code: "IT", head: "Nimal Fernando", studentCount: "842", status: "Active" },
    { name: "Business Studies", code: "BS", head: "Ishara Peris", studentCount: "624", status: "Active" },
    { name: "Engineering", code: "ENG", head: "Ruwan Jayasinghe", studentCount: "516", status: "Active" },
    { name: "Hospitality", code: "HOS", head: "Chathuri Silva", studentCount: "498", status: "Active" },
  ],
  courses: [
    { name: "Web Application Development", code: "HNDIT 2204", department: "Information Technology", lecturer: "Nimal Fernando", credits: "3", status: "Active" },
    { name: "Database Management Systems", code: "HNDIT 2202", department: "Information Technology", lecturer: "Nimal Fernando", credits: "4", status: "Active" },
    { name: "Principles of Management", code: "HNDBS 1101", department: "Business Studies", lecturer: "Ishara Peris", credits: "3", status: "Active" },
    { name: "Engineering Mathematics", code: "HNDENG 1203", department: "Engineering", lecturer: "Ruwan Jayasinghe", credits: "3", status: "Draft" },
    { name: "Hospitality Operations", code: "HNDHOS 1102", department: "Hospitality", lecturer: "Chathuri Silva", credits: "4", status: "Active" },
  ],
};

export const recentActivities = [
  { person: "Nimal Fernando", initials: "NF", action: "Added a new course", target: "Web Application Development", time: "10 min ago", color: "bg-[#f7e6d9] text-[#91562b]" },
  { person: "You", initials: "AD", action: "Updated student record", target: "Amaya Perera · NAW/IT/2024/042", time: "42 min ago", color: "bg-[#f4dfe0] text-[#7a1214]" },
  { person: "Ishara Peris", initials: "IP", action: "Updated department details", target: "Business Studies", time: "2 hours ago", color: "bg-[#e7e9f4] text-[#48558c]" },
  { person: "You", initials: "AD", action: "Added a new lecturer", target: "Chathuri Silva", time: "Yesterday", color: "bg-[#e4efe8] text-[#34714b]" },
  { person: "Ruwan Jayasinghe", initials: "RJ", action: "Created a course draft", target: "Engineering Mathematics", time: "Yesterday", color: "bg-[#f7e6d9] text-[#91562b]" },
];
