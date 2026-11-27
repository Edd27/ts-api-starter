import { PrismaPg } from "@prisma/adapter-pg";
import { ENV } from "../config/env.ts";
import { PrismaClient } from "../generated/prisma/client.ts";

const createPrismaClient = () =>
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: ENV.DATABASE_URL }),
  });

const global = globalThis as typeof globalThis & { prisma?: PrismaClient };

const prisma =
  ENV.NODE_ENV === "production"
    ? createPrismaClient()
    : (global.prisma ??= createPrismaClient());

export default prisma;
