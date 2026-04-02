import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

let prisma: PrismaClient;

if (process.env.NODE_ENV === "production") {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const adapter = new PrismaPg(pool);
  prisma = new PrismaClient({
    adapter,
    errorFormat: "pretty",
  });
} else {
  // In development, keep a singleton to avoid exhausting database connections
  if (!global.prisma) {
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
    const adapter = new PrismaPg(pool);
    global.prisma = new PrismaClient({
      adapter,
      errorFormat: "pretty",
    });
  }
  prisma = global.prisma;
}

declare global {
  var prisma: PrismaClient | undefined;
}

export { prisma };
