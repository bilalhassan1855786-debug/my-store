import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

  const cart = req.cookies.get("cart");

  if (!cart) {
    return NextResponse.json({ error: "Cart empty" }, { status: 400 });
  }

  const items = JSON.parse(cart.value);

  const total = items.reduce(
    (sum: number, p: any) => sum + p.price * p.qty,
    0
  );

  await prisma.order.create({
    data: {
      items,
      total
    }
  });

  const res = NextResponse.json({ success: true });

  res.cookies.set("cart", "", { maxAge: 0 });

  return res;
}