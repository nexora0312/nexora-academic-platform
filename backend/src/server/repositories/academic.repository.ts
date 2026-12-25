import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type {
  CreateCourseInput,
  CreateDepartmentInput,
  CourseListInput,
  DepartmentListInput,
  UpdateCourseInput,
  UpdateDepartmentInput,
} from "@/server/validators/academic.schema";

const departmentSelect = {
  id: true,
  departmentCode: true,
  departmentName: true,
  description: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  _count: { select: { courses: true } },
} as const satisfies Prisma.DepartmentSelect;

const courseSelect = {
  id: true,
  code: true,
  title: true,
  description: true,
  status: true,
  departmentId: true,
  department: {
    select: {
      id: true,
      departmentCode: true,
      departmentName: true,
    },
  },
  createdAt: true,
  updatedAt: true,
} as const satisfies Prisma.CourseSelect;

function toDepartment<T extends { _count?: { courses: number } }>(
  department: T,
) {
  const { _count, ...publicDepartment } = department as T & {
    _count?: { courses: number };
  };
  return {
    ...publicDepartment,
    courseCount: _count?.courses,
  };
}

function toCourse<T extends { code: string; title: string }>(course: T) {
  const { code, title, ...publicCourse } = course;
  return {
    ...publicCourse,
    courseCode: code,
    courseName: title,
  };
}

export const departmentRepository = {
  findByCode(departmentCode: string) {
    return prisma.department.findUnique({
      where: { departmentCode },
      select: { id: true, departmentCode: true },
    });
  },

  findById(id: string) {
    return prisma.department.findUnique({
      where: { id },
      select: departmentSelect,
    });
  },

  async list(input: DepartmentListInput) {
    const where: Prisma.DepartmentWhereInput = {
      ...(input.status === undefined ? {} : { status: input.status }),
      ...(input.search === undefined
        ? {}
        : {
            OR: [
              { departmentCode: { contains: input.search } },
              { departmentName: { contains: input.search } },
              { description: { contains: input.search } },
            ],
          }),
    };
    const [departments, total] = await prisma.$transaction([
      prisma.department.findMany({
        where,
        select: departmentSelect,
        orderBy: { departmentName: "asc" },
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
      prisma.department.count({ where }),
    ]);
    return {
      items: departments.map(toDepartment),
      total,
    };
  },

  async create(input: CreateDepartmentInput) {
    const department = await prisma.department.create({
      data: {
        departmentCode: input.departmentCode,
        departmentName: input.departmentName,
        description: input.description,
        status: "ACTIVE",
      },
      select: departmentSelect,
    });
    return toDepartment(department);
  },

  async update(id: string, input: UpdateDepartmentInput) {
    const department = await prisma.department.update({
      where: { id },
      data: {
        ...(input.departmentName === undefined
          ? {}
          : { departmentName: input.departmentName }),
        ...(input.description === undefined
          ? {}
          : { description: input.description }),
      },
      select: departmentSelect,
    });
    return toDepartment(department);
  },

  async updateStatus(id: string, status: "ACTIVE" | "INACTIVE") {
    const department = await prisma.department.update({
      where: { id },
      data: { status },
      select: departmentSelect,
    });
    return toDepartment(department);
  },
};

export const courseRepository = {
  findByCode(code: string) {
    return prisma.course.findUnique({
      where: { code },
      select: { id: true, code: true },
    });
  },

  async findById(id: string) {
    const course = await prisma.course.findUnique({
      where: { id },
      select: courseSelect,
    });
    return course ? toCourse(course) : null;
  },

  async list(input: CourseListInput) {
    const where: Prisma.CourseWhereInput = {
      ...(input.status === undefined ? {} : { status: input.status }),
      ...(input.departmentId === undefined
        ? {}
        : { departmentId: input.departmentId }),
      ...(input.search === undefined
        ? {}
        : {
            OR: [
              { code: { contains: input.search } },
              { title: { contains: input.search } },
              { description: { contains: input.search } },
              { department: { departmentName: { contains: input.search } } },
            ],
          }),
    };
    const [courses, total] = await prisma.$transaction([
      prisma.course.findMany({
        where,
        select: courseSelect,
        orderBy: { title: "asc" },
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
      prisma.course.count({ where }),
    ]);
    return {
      items: courses.map(toCourse),
      total,
    };
  },

  async create(input: CreateCourseInput) {
    const course = await prisma.course.create({
      data: {
        departmentId: input.departmentId,
        code: input.courseCode,
        title: input.courseName,
        description: input.description,
        status: "ACTIVE",
      },
      select: courseSelect,
    });
    return toCourse(course);
  },

  async update(id: string, input: UpdateCourseInput) {
    const course = await prisma.course.update({
      where: { id },
      data: {
        ...(input.departmentId === undefined
          ? {}
          : { departmentId: input.departmentId }),
        ...(input.courseName === undefined ? {} : { title: input.courseName }),
        ...(input.description === undefined
          ? {}
          : { description: input.description }),
      },
      select: courseSelect,
    });
    return toCourse(course);
  },

  async updateStatus(id: string, status: "ACTIVE" | "INACTIVE") {
    const course = await prisma.course.update({
      where: { id },
      data: { status },
      select: courseSelect,
    });
    return toCourse(course);
  },

  findDepartmentById(id: string) {
    return prisma.department.findUnique({
      where: { id },
      select: { id: true, departmentName: true },
    });
  },
};
