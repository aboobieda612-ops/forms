import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { env } from "prisma/config";
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};
function createClient() {
  const adapter = new PrismaPg(env("DATABASE_URL")!);
  return new PrismaClient({
    adapter,
  });
}

// In development, always build a client from the current generated module.
// Reusing the global instance keeps the schema from before `prisma generate`,
// so new fields such as formNumber are rejected as unknown.
export const prisma =
  process.env.NODE_ENV === "production"
    ? (globalForPrisma.prisma ?? createClient())
    : createClient();

if (process.env.NODE_ENV === "production") {
  globalForPrisma.prisma ??= prisma;
}