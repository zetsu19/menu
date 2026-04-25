"use client";

import { useSearchParams, useParams, useRouter } from "next/navigation";
import { useState } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export default function OrderPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const id = params?.id as string;

  const cart: CartItem[] = JSON.parse(
    searchParams.get("cart") || "[]"
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const total = cart.reduce((sum, i) => {
    return sum + i.price * i.quantity;
  }, 0);

  const placeOrder = async () => {
    try {
      await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cafeId: id,
          customerName: name,
          customerPhone: phone,
          items: cart,
        }),
      });

      // FIX: no window.location
      router.push(`/cafe/${id}/success`);
    } catch (error) {
      console.error("Order failed:", error);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Checkout</h1>

      {/* CART ITEMS */}
      <div className="space-y-2 mb-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border p-2 rounded"
          >
            <p>
              {item.name} x{item.quantity}
            </p>
            <p>{item.price * item.quantity}₮</p>
          </div>
        ))}
      </div>

      <p className="mb-4 font-bold">Total: {total}₮</p>

      {/* INPUTS */}
      <input
        placeholder="Your name"
        className="border p-2 w-full mb-2"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Phone number"
        className="border p-2 w-full mb-4"
        onChange={(e) => setPhone(e.target.value)}
      />

      <button
        onClick={placeOrder}
        className="bg-green-600 text-white w-full py-2 rounded"
      >
        Place Order
      </button>
    </div>
  );
}