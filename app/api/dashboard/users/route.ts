import { UserRole } from "@/app/generated/prisma";
import { validateAndGetAdmin } from "@/app/lib/authVerify";
import prismaClient from "@/app/lib/prismaClient";
import { NextAuthRequest } from "next-auth";
import { NextResponse } from "next/server";

export async function GET(request: NextAuthRequest) {
  try {
    const admin = await validateAndGetAdmin(request);
    if (!admin) {
      return NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    }

    let skip = 0;
    let take = 20;
    let search = "";
    let roleName: UserRole | null = null;

    const page = request.nextUrl.searchParams.get("page") as string;
    const perpage = request.nextUrl.searchParams.get("perpage") as string;
    const keywords = request.nextUrl.searchParams.get("keywords") as string;
    const role_name = request.nextUrl.searchParams.get("role_name") as UserRole | null;

    if (keywords) {
      search = keywords;
    }

    if (role_name) {
      roleName = role_name;
    }

    if (perpage && !isNaN(parseInt(perpage)) && parseInt(page) > 0) {
      take = parseInt(perpage);
    }

    if (page && !isNaN(parseInt(page))) {
      skip = (parseInt(page) - 1) * take;
    }

    const totalUsers = await prismaClient.user.count({
      where: {
        name: {
          contains: search,
        },
        ...(roleName && { role: roleName }),
      },
    });

    const totalPages = Math.ceil(totalUsers / take);

    const users = await prismaClient.user.findMany({
      where: {
        name: {
          contains: search,
        },
        ...(roleName && { role: roleName }),
      },
      orderBy: {
        createdAt: "desc",
      },
      skip: skip,
      take: take,
    });

    return NextResponse.json({ items: users, pages: totalPages });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: err || "Something went wrong!" }, { status: 500 });
  }
}
