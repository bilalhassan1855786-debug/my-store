"use client";

import { useEffect, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function Dashboard() {

  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async () => {

    if (!name || !price || !image) {
      alert("Fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });

    const uploadData = await uploadRes.json();

    await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        price: Number(price),
        image: uploadData.filename
      })
    });

    setName("");
    setPrice("");
    setImage(null);

    fetchProducts();
  };

  const deleteProduct = async (id: string) => {
    await fetch(`/api/products/${id}`, {
      method: "DELETE"
    });

    fetchProducts();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10">

      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="bg-white p-6 shadow rounded mb-10">

        <h2 className="font-bold mb-4">Add Product</h2>

        <label className="block mb-1 font-medium">Product Name</label>
        <input
          className="border p-2 w-full mb-3"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="block mb-1 font-medium">Price</label>
        <input
          className="border p-2 w-full mb-3"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <label className="block mb-1 font-medium">Product Image</label>
        <input
          type="file"
          title="Upload product image"
          className="mb-3"
          onChange={(e) =>
            setImage(e.target.files ? e.target.files[0] : null)
          }
        />

        <button
          onClick={addProduct}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Product
        </button>

      </div>

      <h2 className="text-xl font-bold mb-4">Products</h2>

      <div className="grid grid-cols-3 gap-6">

        {products.map((p) => (

          <div key={p.id} className="bg-white p-4 shadow rounded">

            <img
              src={`/uploads/${p.image}`}
              alt={p.name}
              title={p.name}
              className="h-40 w-full object-cover"
            />

            <h3 className="font-bold mt-2">{p.name}</h3>

            <p>${p.price}</p>

            <button
              onClick={() => deleteProduct(p.id)}
              className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}