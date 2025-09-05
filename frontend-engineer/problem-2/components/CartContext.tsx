"use client";
import React from "react";
import type { Product } from "../data/products";

type Item = { product: Product; qty: number };
type CartState = { items: Item[] };
type Action =
  | { type: "add"; product: Product }
  | { type: "remove"; id: string }
  | { type: "clear" }
  | { type: "qty"; id: string; qty: number };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.items.find(i => i.product.id === action.product.id);
      if (existing) {
        return { items: state.items.map(i => i.product.id === action.product.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { items: [...state.items, { product: action.product, qty: 1 }] };
    }
    case "remove":
      return { items: state.items.filter(i => i.product.id != action.id) };
    case "qty":
      return { items: state.items.map(i => i.product.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i) };
    case "clear":
      return { items: [] };
    default:
      return state;
  }
}

const CartContext = React.createContext<{ state: CartState; dispatch: React.Dispatch<Action> } | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, { items: [] });
  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
