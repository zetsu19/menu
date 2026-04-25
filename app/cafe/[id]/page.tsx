"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Item = {
  id: string;
  name: string;
  price: number;
};

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export default function MenuPage() {
  const params = useParams();
  const router = useRouter();

  const id = params?.id as string | undefined;

  const [items, setItems] = useState<Item[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  // FETCH MENU
  useEffect(() => {
    if (!id) return;

    async function fetchItems() {
      try {
        const res = await fetch(`/api/item/${id}`);
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Failed to fetch items:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchItems();
  }, [id]);

  // ADD TO CART
  const addToCart = (item: Item) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === item.id);

      if (exists) {
        return prev.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const total = cart.reduce((sum, i) => {
    return sum + i.price * i.quantity;
  }, 0);

  // LOADING STATE
  if (loading) return <p className="p-4">Loading...</p>;
  if (!id) return <p className="p-4">Invalid café ID</p>;

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* HEADER */}
      <h1 className="text-2xl font-bold mb-4">Café Menu</h1>

      {/* ITEMS */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border p-3 rounded"
          >
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">{item.price}₮</p>
            </div>

            <button
              onClick={() => addToCart(item)}
              className="bg-black text-white px-3 py-1 rounded"
            >
              + Add
            </button>
          </div>
        ))}
      </div>

      {/* CART BAR */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
          <div className="flex justify-between items-center max-w-md mx-auto">
            <p>
              {cart.length} items · <b>{total}₮</b>
            </p>

            <button
              onClick={() => {
                // safer than URL encoding big JSON
                localStorage.setItem("cart", JSON.stringify(cart));
                router.push(`/cafe/${id}/order`);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}