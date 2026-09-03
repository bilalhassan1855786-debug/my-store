import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">My Store</h1>
      <div className="space-x-4">
        <Link href="/">Home</Link>
         <Link href="/products">Products</Link>
       <Link href="/cart">Cart</Link>
       <Link href="/contact">Contact</Link>
       <Link href="/admin/login">Admin</Link>
        
        
      </div>
    </nav>
  );
}