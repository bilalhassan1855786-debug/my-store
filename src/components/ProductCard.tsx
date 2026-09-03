type Product = { id: string; name: string; description: string; price: number; image: string };

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border rounded p-4 bg-white shadow">
      <img src={`/uploads/${product.image}`} alt={product.name} className="h-48 w-full object-cover mb-2"/>
      <h3 className="font-bold">{product.name}</h3>
      <p>{product.description}</p>
      <p className="font-semibold">${product.price}</p>
    </div>
  );
}