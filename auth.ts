import NextAuth from "next-auth";
import bcrypt from "bcryptjs";
import { User } from "@/app/generated/prisma";
import Credentials from "next-auth/providers/credentials";
import prismaClient from "@/app/lib/prismaClient";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    // Google,
    Credentials({
      credentials: {
        email: {
          type: "email",
          label: "Email",
          placeholder: "johndoe@gmail.com",
        },
        password: {
          type: "password",
          label: "Password",
          placeholder: "*****",
        },
      },
      authorize: async (credentials) => {
        try {
          const { email, password } = credentials as { email: string; password: string };
          const _user = await prismaClient.user.findUniqueOrThrow({
            where: { email },
            select: { password: true },
          });
          if (!_user.password || !bcrypt.compareSync(password, _user.password)) {
            throw new Error("Invalid password!");
          }

          const user = await prismaClient.user.findUniqueOrThrow({
            where: { email },
          });
          return user;
        } catch (err) {
          console.error(err);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: "/signin",
  },
  secret: process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, trigger, session }) {
      if (!token.sub) {
        throw new Error("Unauthorized!");
      }
      if (trigger === "update" && session?.user) {
        token.user = session.user;
      }
      if (!token.user) {
        try {
          const user = await prismaClient.user.findUnique({
            where: {
              id: token.sub,
            },
          });
          if (!user) {
            throw new Error("User not found!");
          }
          token.user = user;
        } catch (err: any) {
          console.error(err);
          throw new Error(err.message || "Something went wrong!");
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user = token.user as User;
      return session;
    },
  },
});
