"use client";
import React from "react";
import { PRODUCTS, type Product } from "../../data/products";
import { useCart } from "../../components/CartContext";

export default function Catalog() {
  const { dispatch } = useCart();
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState<"All" | Product["category"]>("All");

  const filtered = PRODUCTS.filter(p =>
    (cat === "All" || p.category === cat) &&
    (q === "" || p.title.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Product Catalog</h1>
      <div className="flex flex-wrap gap-3">
        <input
          className="border rounded-xl px-3 py-2 focus-ring"
          placeholder="Search products…"
          value={q}
          onChange={e => setQ(e.target.value)}
          aria-label="Search products"
        />
        <select
          className="border rounded-xl px-3 py-2 focus-ring"
          value={cat}
          onChange={e => setCat(e.target.value as any)}
          aria-label="Filter category"
        >
          {["All", "Apparel", "Electronics", "Home"].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(p => (
          <li key={p.id} className="bg-white rounded-2xl shadow p-4 grid gap-2">
            <img src={p.image} alt="" width={400} height={240} loading="lazy" className="rounded-xl aspect-video object-contain bg-slate-50" />
            <div className="font-semibold">{p.title}</div>
            <div className="text-sm text-slate-500">{p.category}</div>
            <div className="flex items-center justify-between">
              <span className="font-bold">${p.price}</span>
              <button
                className="px-3 py-2 rounded-xl bg-blue-600 text-white focus-ring"
                onClick={() => dispatch({ type: "add", product: p })}
              >
                Add to Cart
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
