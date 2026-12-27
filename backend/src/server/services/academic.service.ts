import { Prisma } from "@prisma/client";
import {
  ConflictError,
  NotFoundError,
} from "@/server/errors/app-error";
import {
  courseRepository,
  departmentRepository,
} from "@/server/repositories/academic.repository";
import type {
  CreateCourseInput,
  CreateDepartmentInput,
  CourseListInput,
  CourseStatusInput,
  DepartmentListInput,
  DepartmentStatusInput,
  UpdateCourseInput,
  UpdateDepartmentInput,
} from "@/server/validators/academic.schema";

function handleUniqueConstraint(error: unknown, message: string): never {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  ) {
    throw new ConflictError(message);
  }
  throw error;
}

export const departmentService = {
  async listDepartments(input: DepartmentListInput) {
    const result = await departmentRepository.list(input);
    return {
      items: result.items,
      meta: {
        page: input.page,
        limit: input.limit,
        total: result.total,
      },
    };
  },

  async getDepartment(id: string) {
    const department = await departmentRepository.findById(id);
    if (!department) {
      throw new NotFoundError("Department not found.");
    }
    return department;
  },

  async createDepartment(input: CreateDepartmentInput) {
    const duplicate = await departmentRepository.findByCode(
      input.departmentCode,
    );
    if (duplicate) {
      throw new ConflictError("A department with this code already exists.");
    }
    try {
      return await departmentRepository.create(input);
    } catch (error) {
      handleUniqueConstraint(
        error,
        "A department with this code already exists.",
      );
    }
  },

  async updateDepartment(id: string, input: UpdateDepartmentInput) {
    await this.getDepartment(id);
    try {
      return await departmentRepository.update(id, input);
    } catch (error) {
      handleUniqueConstraint(error, "Department update failed.");
    }
  },

  async updateDepartmentStatus(id: string, input: DepartmentStatusInput) {
    await this.getDepartment(id);
    const status = input.status ?? (input.isActive ? "ACTIVE" : "INACTIVE");
    return departmentRepository.updateStatus(id, status);
  },
};

export const courseService = {
  async listCourses(input: CourseListInput) {
    const result = await courseRepository.list(input);
    return {
      items: result.items,
      meta: {
        page: input.page,
        limit: input.limit,
        total: result.total,
      },
    };
  },

  async getCourse(id: string) {
    const course = await courseRepository.findById(id);
    if (!course) {
      throw new NotFoundError("Course not found.");
    }
    return course;
  },

  async createCourse(input: CreateCourseInput) {
    const department = await courseRepository.findDepartmentById(
      input.departmentId,
    );
    if (!department) {
      throw new NotFoundError("Department not found.");
    }
    const duplicate = await courseRepository.findByCode(input.courseCode);
    if (duplicate) {
      throw new ConflictError("A course with this code already exists.");
    }
    try {
      return await courseRepository.create(input);
    } catch (error) {
      handleUniqueConstraint(error, "A course with this code already exists.");
    }
  },

  async updateCourse(id: string, input: UpdateCourseInput) {
    await this.getCourse(id);
    if (input.departmentId !== undefined) {
      const department = await courseRepository.findDepartmentById(
        input.departmentId,
      );
      if (!department) {
        throw new NotFoundError("Department not found.");
      }
    }
    try {
      return await courseRepository.update(id, input);
    } catch (error) {
      handleUniqueConstraint(error, "Course update failed.");
    }
  },

  async updateCourseStatus(id: string, input: CourseStatusInput) {
    await this.getCourse(id);
    const status = input.status ?? (input.isActive ? "ACTIVE" : "INACTIVE");
    return courseRepository.updateStatus(id, status);
  },
};
