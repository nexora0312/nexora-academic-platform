import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type {
  CreateUserInput,
  UpdateUserInput,
  UserListInput,
} from "@/server/validators/user.schema";

const userSelect = {
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  status: true,
  role: {
    select: {
      id: true,
      name: true,
    },
  },
  createdAt: true,
  updatedAt: true,
} as const satisfies Prisma.UserSelect;

const authenticationUserSelect = {
  id: true,
  email: true,
  passwordHash: true,
  firstName: true,
  lastName: true,
  status: true,
  role: {
    select: {
      name: true,
    },
  },
} as const satisfies Prisma.UserSelect;

export type UserRecord = Prisma.UserGetPayload<{ select: typeof userSelect }>;
export type AuthenticationUserRecord = Prisma.UserGetPayload<{
  select: typeof authenticationUserSelect;
}>;

function toPublicUser(user: UserRecord) {
  const { status, firstName, lastName, ...publicUser } = user;
  return {
    ...publicUser,
    firstName,
    lastName,
    isActive: status === "ACTIVE",
    name: `${firstName} ${lastName}`.trim(),
  };
}

export const userRepository = {
  findUserForAuthentication(email: string): Promise<AuthenticationUserRecord | null> {
    return prisma.user.findUnique({
      where: { email },
      select: authenticationUserSelect,
    });
  },

  async list(input: UserListInput) {
    const where: Prisma.UserWhereInput = {
      ...(input.status === undefined ? {} : { status: input.status }),
      ...(input.roleName === undefined
        ? {}
        : { role: { name: input.roleName } }),
      ...(input.search === undefined
        ? {}
        : {
            OR: [
              { email: { contains: input.search } },
              { firstName: { contains: input.search } },
              { lastName: { contains: input.search } },
            ],
          }),
    };
    const [users, total] = await prisma.$transaction([
      prisma.user.findMany({
      select: userSelect,
      orderBy: { createdAt: "desc" },
        where,
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
      prisma.user.count({ where }),
    ]);
    return {
      items: users.map(toPublicUser),
      total,
    };
  },

  async findById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
      select: userSelect,
    });
    return user ? toPublicUser(user) : null;
  },

  findRoleByName(name: string) {
    return prisma.role.findUnique({
      where: { name },
      select: { id: true, name: true },
    });
  },

  async findSessionActor(sessionId: string, now = new Date()) {
    const session = await prisma.session.findFirst({
      where: {
        id: sessionId,
        expiresAt: { gt: now },
        user: { status: "ACTIVE" },
      },
      select: {
        userId: true,
        user: { select: { role: { select: { name: true } } } },
      },
    });

    return session
      ? { id: session.userId, role: session.user.role.name }
      : null;
  },

  createSession(userId: string, expiresAt: Date) {
    return prisma.session.create({
      data: { userId, expiresAt },
      select: { id: true, expiresAt: true },
    });
  },

  deleteSession(sessionId: string) {
    return prisma.session.deleteMany({ where: { id: sessionId } });
  },

  deleteExpiredSessions(now = new Date()) {
    return prisma.session.deleteMany({
      where: { expiresAt: { lte: now } },
    });
  },

  async create(input: CreateUserInput, roleId: string, passwordHash: string) {
    const user = await prisma.user.create({
      data: {
        email: input.email,
        passwordHash,
        firstName: input.firstName,
        lastName: input.lastName,
        roleId,
        status: input.isActive ? "ACTIVE" : "INACTIVE",
      },
      select: userSelect,
    });
    return toPublicUser(user);
  },

  async update(id: string, input: UpdateUserInput, roleId?: string) {
    const user = await prisma.user.update({
      where: { id },
      data: {
        ...(input.email === undefined ? {} : { email: input.email }),
        ...(input.isActive === undefined
          ? {}
          : { status: input.isActive ? "ACTIVE" : "INACTIVE" }),
        ...(roleId === undefined ? {} : { roleId }),
      },
      select: userSelect,
    });
    return toPublicUser(user);
  },
};
