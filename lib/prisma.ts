import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";



const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// l'adaptateur reçoit l'adresse de la base
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

// réutilise le client s'il existe déjà, sinon en crée un
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

// en développement, on le garde de côté pour le prochain rechargement
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
