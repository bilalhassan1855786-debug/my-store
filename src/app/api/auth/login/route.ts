import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "supersecret";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  // Find admin
  let admin = await prisma.admin.findUnique({
    where: { email },
  });

  // If admin not exists create one automatically
  if (!admin) {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    admin = await prisma.admin.create({
      data: {
        email: "admin@example.com",
        password: hashedPassword,
      },
    });
  }

  const isValid = await bcrypt.compare(password, admin.password);

  if (!isValid) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const token = jwt.sign({ id: admin.id }, SECRET, {
    expiresIn: "1d",
  });

  const response = NextResponse.json({ success: true });

  response.cookies.set("token", token, {
    httpOnly: true,
    path: "/",
  });

  return response;
}