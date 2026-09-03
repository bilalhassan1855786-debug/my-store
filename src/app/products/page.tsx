"use client";

import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function ProductsPage() {

  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addToCart = async (product: Product) => {

    await fetch("/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    alert("Added to cart");
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 grid grid-cols-3 gap-6">

      {products.map((p) => (

        <div key={p.id} className="bg-blue-300 p-4 shadow rounded">

          <img
            src={`/uploads/${p.image}`}
            className="h-40 w-full object-cover"
          />

          <h2 className="font-bold">{p.name}</h2>

          <p>${p.price}</p>

          <button
            onClick={() => addToCart(p)}
            className="bg-black text-white px-4 py-2 mt-2 rounded"
          >
            Add to Cart
          </button>

        </div>

      ))}

    </div>
  );
}