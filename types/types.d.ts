import { JWT } from "next-auth/jwt";
import { User as PrismaUser } from "@/app/generated/prisma";
import NextAuth, { type DefaultSession } from "next-auth";
import NextAuth from "next-auth";
import { AdapterUser } from "next-auth/adapters";

declare module "next-auth/adapters" {
  interface AdapterUser extends Omit<PrismaUser, "password"> {
    emailVerified?: Date | null;
  }
}

declare module "next-auth" {
  interface User extends Omit<PrismaUser, "password"> {}

  interface Session {
    user: AdapterUser;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
  }
}
