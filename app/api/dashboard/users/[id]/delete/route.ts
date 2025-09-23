import { validateAndGetAdmin } from "@/app/(backend)/libs/authVerify";
import prismaClient from "@/app/(backend)/libs/prismaClient";
import { NextRequest, NextResponse } from "next/server";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(request: NextRequest, context: Context) {
  try {
    const admin = await validateAndGetAdmin(request);
    if (!admin) {
      return NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    }

    const id = (await context.params).id;

    const user = await prismaClient.user.findUnique({
      where: { id: id },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found!" }, { status: 404 });
    }

    const name = request.nextUrl.searchParams.get("name");

    if (name !== user.name) {
      return NextResponse.json({ message: "User's name not match!" }, { status: 400 });
    }

    if (user.role == "ADMIN") {
      return NextResponse.json({ message: "Admin account can't be deleted!" }, { status: 404 });
    }

    await prismaClient.user.delete({
      where: {
        id: user.id,
      },
    });

    return NextResponse.json({ message: "User deleted successfully!" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
  }
}
