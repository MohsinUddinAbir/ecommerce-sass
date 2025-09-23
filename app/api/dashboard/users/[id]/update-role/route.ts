import { validateAndGetAdmin } from "@/app/(backend)/libs/authVerify";
import prismaClient from "@/app/(backend)/libs/prismaClient";
import { UserRoles } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

type UpdateFields = {
  role: UserRoles;
};

const validateData = (data: UpdateFields) => {
  if (!data.role) {
    return { success: false, message: "User role required!" };
  }

  if (!Object.values(UserRoles).includes(data.role)) {
    return { success: false, message: "Role name invalid!" };
  }

  return { success: true, message: "Data valid!" };
};

export async function POST(request: NextRequest, context: Context) {
  try {
    const admin = await validateAndGetAdmin(request);
    if (!admin) {
      return NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    }

    const id = (await context.params).id;
    const { role } = (await request.json()) as UpdateFields;
    const data = { role } as UpdateFields;

    const result = validateData(data);
    if (!result.success) {
      return NextResponse.json({ message: result.message }, { status: 422 });
    }

    const user = await prismaClient.user.findUnique({
      where: { id: id },
    });
    if (!user) {
      return NextResponse.json({ message: "User not found!" }, { status: 404 });
    }

    if (user.role == "ADMIN") {
      return NextResponse.json({ message: "You can't change admin role!" }, { status: 403 });
    }
    await prismaClient.user.update({
      where: {
        id: user.id,
      },
      data: data,
    });

    return NextResponse.json({ message: "User updated successfully!" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
  }
}
