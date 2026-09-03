"use client";

import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

export default function CartPage() {

  const [cart, setCart] = useState<Product[]>([]);

  const fetchCart = async () => {
    const res = await fetch("/api/cart");
    const data = await res.json();
    setCart(data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (id: string) => {
    await fetch("/api/cart", {
      method: "DELETE",
      body: JSON.stringify({ id }),
      headers: {
        "Content-Type": "application/json"
      }
    });

    fetchCart();
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);

  return (
    <div className="max-w-5xl mx-auto mt-10">

      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 && <p>No products in cart</p>}

      <div className="space-y-4">

        {cart.map((p) => (

          <div key={p.id} className="flex gap-4 bg-white p-4 shadow rounded">

            <img src={`/uploads/${p.image}`} className="w-24 h-24 object-cover" />

            <div className="flex-1">
              <h2 className="font-bold">{p.name}</h2>
              <p>Price: ${p.price}</p>
              <p>Qty: {p.qty}</p>
            </div>

            <button
              onClick={() => removeItem(p.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>

          </div>

        ))}

      </div>

      <h2 className="text-xl font-bold mt-6">
        Total: ${total}
      </h2>

      <a
        href="/checkout"
        className="bg-black text-white px-6 py-2 mt-4 inline-block rounded"
      >
        Checkout
      </a>

    </div>
  );
}