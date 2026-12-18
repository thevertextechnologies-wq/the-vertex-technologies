/**
 * Creates the single Vertex workspace and its first Owner. Safe to run again:
 * it never deletes data and skips anything that already exists.
 *
 *   SEED_OWNER_EMAIL=... SEED_OWNER_NAME=... SEED_OWNER_PASSWORD=... npm run db:seed
 *
 * Everyone else joins by invitation (Settings → Members → Invite).
 */
import "dotenv/config";
import { config as loadEnv } from "dotenv";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../server/generated/prisma/client.js";

loadEnv({ path: ".env.local", override: false });

const COMPANY_NAME = "The Vertex Technologies";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is required (set it in .env.local).`);
  return value;
}

async function main() {
  const email = required("SEED_OWNER_EMAIL").toLowerCase();
  const name = required("SEED_OWNER_NAME");
  const password = required("SEED_OWNER_PASSWORD");
  if (password.length < 12) throw new Error("SEED_OWNER_PASSWORD must be at least 12 characters.");

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DIRECT_URL ?? required("DATABASE_URL") }),
  });

  try {
    let company = await prisma.company.findFirst({ orderBy: { createdAt: "asc" } });
    if (!company) {
      company = await prisma.company.create({
        data: {
          name: COMPANY_NAME,
          industry: "Technology",
          country: "Pakistan",
          timezone: "Asia/Karachi",
          currency: "PKR",
          plan: "INTERNAL",
        },
      });
      await prisma.location.create({ data: { companyId: company.id, name: "Lahore HQ" } });
      console.log(`Created company "${company.name}"`);
    } else {
      console.log(`Company "${company.name}" already exists`);
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    const userId = existing
      ? existing.id
      : await prisma.$transaction(async (tx) => {
          const user = await tx.user.create({
            data: {
              companyId: company.id,
              name,
              email,
              passwordHash: await bcrypt.hash(password, 12),
              role: "OWNER",
              isActive: true,
              emailVerifiedAt: new Date(),
            },
          });
          await tx.organizationMember.create({
            data: { userId: user.id, companyId: company.id, role: "OWNER", isActive: true },
          });
          return user.id;
        });

    // Employee profile, like invitation acceptance creates: posting, clock-in and
    // other people features need one.
    const linked = await prisma.employee.findUnique({ where: { userId_companyId: { userId, companyId: company.id } } });
    if (!linked) {
      const [firstName, ...rest] = name.trim().split(/\s+/);
      const hq = await prisma.location.findFirst({ where: { companyId: company.id }, orderBy: { name: "asc" } });
      await prisma.employee.create({
        data: {
          companyId: company.id,
          userId,
          email,
          firstName: firstName || email.split("@")[0],
          lastName: rest.join(" ") || "Not provided",
          jobTitle: "Owner",
          status: "ACTIVE",
          locationId: hq?.id ?? null,
          workScheduleId: company.defaultWorkScheduleId,
          attendancePolicyId: company.defaultAttendancePolicyId,
        },
      });
      console.log("Linked an employee profile to the owner");
    }

    if (existing) {
      console.log(`User ${email} already exists`);
      return;
    }
    console.log(`Created owner ${email}. Sign in at /login`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
