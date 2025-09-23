import { validateAndGetAdmin } from "@/app/lib/authVerify";
import prismaClient from "@/app/lib/prismaClient";
import { NextResponse } from "next/server";
import { NextAuthRequest } from "next-auth";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: NextAuthRequest, context: Context) {
  try {
    const admin = await validateAndGetAdmin(request);
    if (!admin) {
      return NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    }
    const id = (await context.params).id;

    const user = await prismaClient.user.findFirst({
      where: { id },
    });
    if (!user) {
      return NextResponse.json({ message: "User not found!" }, { status: 404 });
    }
    return NextResponse.json(user);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
  }
}
