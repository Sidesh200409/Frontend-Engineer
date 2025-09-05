"use client";
import React from "react";
import { useCart } from "../../components/CartContext";

export default function CartPage() {
  const { state, dispatch } = useCart();
  const total = state.items.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Shopping Cart</h1>
      {state.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid gap-4">
          {state.items.map(({ product, qty }) => (
            <div key={product.id} className="bg-white rounded-2xl shadow p-4 flex items-center gap-4">
              <img src={product.image} alt="" width={80} height={80} className="rounded-lg bg-slate-100 object-contain" />
              <div className="grid flex-1">
                <div className="font-semibold">{product.title}</div>
                <div className="text-sm text-slate-500">${product.price}</div>
              </div>
              <input
                className="border rounded-xl px-2 py-1 w-16 text-center"
                type="number"
                min={1}
                value={qty}
                onChange={e => dispatch({ type: "qty", id: product.id, qty: Number(e.target.value || 1) })}
                aria-label={`Quantity for ${product.title}`}
              />
              <button className="px-3 py-2 rounded-xl bg-slate-100" onClick={() => dispatch({ type: "remove", id: product.id })}>
                Remove
              </button>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold">Total: ${total}</div>
            <a href="/checkout" className="px-4 py-2 rounded-xl bg-green-600 text-white">Checkout</a>
          </div>
        </div>
      )}
    </div>
  );
}
