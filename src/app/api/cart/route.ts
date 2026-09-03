import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const cart = req.cookies.get("cart");
  return NextResponse.json(cart ? JSON.parse(cart.value) : []);
}

export async function POST(req: NextRequest) {
  const product = await req.json();

  const existing = req.cookies.get("cart");
  let cart: any[] = existing ? JSON.parse(existing.value) : [];

  const index = cart.findIndex((item) => item.id === product.id);

  if (index > -1) {
    cart[index].qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  const res = NextResponse.json({ success: true });

  res.cookies.set("cart", JSON.stringify(cart), {
    path: "/"
  });

  return res;
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();

  const existing = req.cookies.get("cart");
  let cart: any[] = existing ? JSON.parse(existing.value) : [];

  cart = cart.filter((item) => item.id !== id);

  const res = NextResponse.json({ success: true });

  res.cookies.set("cart", JSON.stringify(cart), {
    path: "/"
  });

  return res;
}