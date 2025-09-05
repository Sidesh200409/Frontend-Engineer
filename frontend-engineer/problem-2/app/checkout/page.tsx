"use client";
import React from "react";
import { useCart } from "../../components/CartContext";

export default function Checkout() {
  const { state, dispatch } = useCart();
  const [placed, setPlaced] = React.useState(false);

  const total = state.items.reduce((s, i) => s + i.product.price * i.qty, 0);

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlaced(true);
    dispatch({ type: "clear" });
  }

  if (placed) {
    return <div className="grid gap-2">
      <h1 className="text-2xl font-semibold">Order placed ✅</h1>
      <p>Thank you! You will receive an email confirmation shortly.</p>
      <a href="/orders" className="underline">Go to Orders</a>
    </div>;
  }

  return (
    <form onSubmit={placeOrder} className="grid gap-4 max-w-xl">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <label className="grid gap-2">
        <span className="text-sm">Email</span>
        <input required type="email" className="border rounded-xl px-3 py-2 focus-ring" />
      </label>
      <label className="grid gap-2">
        <span className="text-sm">Address</span>
        <input required className="border rounded-xl px-3 py-2 focus-ring" />
      </label>
      <div className="flex items-center justify-between">
        <div className="font-semibold">Total: ${total}</div>
        <button className="px-4 py-2 rounded-xl bg-blue-600 text-white">Place Order</button>
      </div>
    </form>
  );
}
