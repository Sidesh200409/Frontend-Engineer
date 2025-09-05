import "./globals.css";
import React from "react";

export const metadata = {
  title: "E‑commerce Dashboard",
  description: "Demo dashboard with catalog, cart, orders, and analytics"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-slate-900">
        <div className="grid md:grid-cols-[240px_1fr] min-h-screen">
          <aside className="bg-white border-r">
            <div className="p-4 font-bold text-lg">ShopAdmin</div>
            <nav className="grid gap-2 p-2">
              <a href="/" className="px-3 py-2 rounded-xl hover:bg-slate-100 focus-ring">Dashboard</a>
              <a href="/catalog" className="px-3 py-2 rounded-xl hover:bg-slate-100 focus-ring">Catalog</a>
              <a href="/cart" className="px-3 py-2 rounded-xl hover:bg-slate-100 focus-ring">Cart</a>
              <a href="/orders" className="px-3 py-2 rounded-xl hover:bg-slate-100 focus-ring">Orders</a>
              <a href="/analytics" className="px-3 py-2 rounded-xl hover:bg-slate-100 focus-ring">Analytics</a>
            </nav>
          </aside>
          <main className="p-4 md:p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
