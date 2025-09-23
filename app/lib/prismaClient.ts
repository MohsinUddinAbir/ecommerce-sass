import { PrismaClient } from "../generated/prisma";

const prismaClient = new PrismaClient({
  omit: {
    user: {
      password: true,
    },
  },
});

export default prismaClient;
