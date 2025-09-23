import { UserRole } from "../generated/prisma";
import { NextAuthRequest } from "next-auth";

export const getAuthUser = async (req: NextAuthRequest) => {
  const user = req.auth?.user;
  if (!user) return null;
  return user;
};

export const validateAndGetAdmin = async (req: NextAuthRequest) => {
  const user = req.auth?.user;
  if (!user) return null;
  if (user.role !== UserRole.SUPERADMIN) {
    return null;
  }
  return user;
};

export const validateAndGetUser = async (req: NextAuthRequest) => {
  const user = req.auth?.user;
  if (!user) return null;
  if (user.role !== UserRole.SUPERADMIN) {
    return null;
  }
  return user;
};
