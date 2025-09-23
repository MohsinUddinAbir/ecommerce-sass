import Joi from "joi";
import bcrypt from "bcryptjs";
import prismaClient from "@/app/lib/prismaClient";
import { NextRequest, NextResponse } from "next/server";

type Fields = {
  name: string;
  email: string;
  password: string;
};

const validateFields = (fields: Fields) => {
  const schema = Joi.object<Fields>({
    name: Joi.string().max(200).required().label("Name"),
    email: Joi.string().email().required().label("Email"),
    password: Joi.string().min(8).max(32).required().label("Password"),
  });
  return schema.validate(fields);
};

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    const data = {
      name,
      email,
      password,
    } as Fields;

    console.log(data);

    const { error, value: fields } = validateFields(data as Fields);
    if (error) {
      return NextResponse.json({ message: error.message }, { status: 422 });
    }

    const user = await prismaClient.user.findUnique({ where: { email: email } });
    if (user) {
      return NextResponse.json({ message: "This email already used!" }, { status: 422 });
    }

    const pwdHash = bcrypt.hashSync(fields.password, 10);

    await prismaClient.user.create({
      data: {
        name: fields.name,
        email: fields.email,
        password: pwdHash,
      },
    });

    return NextResponse.json({ message: "Registration success!" });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ message: "Something went wrong!" }, { status: 500 });
  }
}
