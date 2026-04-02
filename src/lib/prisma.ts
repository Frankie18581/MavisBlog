import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

declare global {
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

function getPrismaClient() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is not set");
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const adapter = new PrismaPg(pool);
  
  return new PrismaClient({
    adapter,
    errorFormat: "pretty",
  }) as PrismaClient;
}

function initPrisma() {
  if (process.env.NODE_ENV === "production") {
    if (!global.prisma) {
      global.prisma = getPrismaClient();
    }
    return global.prisma;
  } else {
    // In development, keep a singleton to avoid exhausting database connections
    if (!global.prisma) {
      global.prisma = getPrismaClient();
    }
    return global.prisma;
  }
}

prisma = initPrisma() || getPrismaClient();

export { prisma };
