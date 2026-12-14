import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.role.createMany({
    data: [
      { name: "SUPER_ADMIN", description: "System super administrator" },
      { name: "ADMIN", description: "Campus administrator" },
      { name: "HOD", description: "Head of Department" },
      { name: "LECTURER", description: "Academic lecturer" },
      { name: "ACADEMIC_OFFICER", description: "Academic officer" },
      { name: "STUDENT", description: "Campus student" },
    ],
    skipDuplicates: true,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
