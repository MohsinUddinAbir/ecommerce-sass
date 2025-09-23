import { validateAndGetAdmin } from "@/app/(backend)/libs/authVerify";
import prismaClient from "@/app/(backend)/libs/prismaClient";
import { NextRequest, NextResponse } from "next/server";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

type UpdateFields = {
  name: string;
  bio: string;
};

const validateData = (data: UpdateFields) => {
  if (!data.name) {
    return { success: false, message: "User name required!" };
  }

  if (data.name.length < 1 || data.name.length > 20) {
    return { success: false, message: "Maximum Name length 20 characters!" };
  }

  if (data.bio && data.bio.length > 200) {
    return { success: false, message: "Maximum bio length 200 characters!" };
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

    const { name, bio } = (await request.json()) as UpdateFields;

    const data = { name, bio } as UpdateFields;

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
