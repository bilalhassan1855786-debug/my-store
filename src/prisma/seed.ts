// src/prisma/seed.ts
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";

async function main() {
  const hashed = await bcrypt.hash("admin123", 10); // Password
  await prisma.admin.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", password: hashed },
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());