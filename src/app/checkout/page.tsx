"use client";

export default function CheckoutPage() {

  const placeOrder = async () => {

    const res = await fetch("/api/checkout", {
      method: "POST"
    });

    if (res.ok) {
      alert("Order placed successfully");
      window.location.href = "/";
    } else {
      alert("Error placing order");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-20 text-center">

      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <button
        onClick={placeOrder}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Place Order
      </button>

    </div>
  );
}