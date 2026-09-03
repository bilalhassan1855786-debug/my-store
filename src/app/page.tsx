import { prisma } from "@/lib/prisma";
import { Product } from "@prisma/client";
import Image from "next/image";

export default async function Home() {
  const products: Product[] = await prisma.product.findMany();

  return (
    <div className="max-w-6xl mx-auto mt-10 grid grid-cols-3 gap-6">
      {products.map((p: Product) => (
        <div key={p.id} className="bg-blue-500 shadow p-3 rounded">

          <Image
            src={`/uploads/${p.image}`}
            alt={p.name}
            width={300}
            height={200}
            className="h-60 w-200 object-cover mb-2"
          />

          <h2 className="font-bold">{p.name}</h2>

          <p>${p.price}</p>

        </div>
      ))}
    </div>
  );
}