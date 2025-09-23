import { validateAndGetAdmin } from "@/app/(backend)/libs/authVerify";
import prismaClient from "@/app/(backend)/libs/prismaClient";
import { NextRequest, NextResponse } from "next/server";

type Context = {
  params: Promise<{
    id: string;
  }>;
};

type UpdateFields = {
  amount: number;
  desc: string;
  increment: boolean;
};

const validateData = (data: UpdateFields) => {
  if (data.amount === null) {
    return { success: false, message: "Amount is required!" };
  }

  if (data.amount <= 0) {
    return { success: false, message: "Amount must be a positive number!" };
  }

  if (data.increment === null) {
    return { success: false, message: "Operation is required!" };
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

    const { amount, desc, increment } = (await request.json()) as UpdateFields;

    const data = { amount, desc, increment } as UpdateFields;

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

    if (data.increment) {
      await prismaClient.user.update({
        where: {
          id: user.id,
        },
        data: {
          points: {
            increment: data.amount,
          },
        },
      });
    } else {
      if (user.points - data.amount < 0) {
        data.amount = 0;
      }
      await prismaClient.user.update({
        where: {
          id: user.id,
        },
        data: {
          points: {
            decrement: data.amount,
          },
        },
      });
    }

    return NextResponse.json({ message: "User updated successfully!" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
  }
}
