export type Product = {
  id: string;
  title: string;
  price: number;
  rating: number;
  category: "Apparel" | "Electronics" | "Home";
  image: string;
  stock: number;
};

export const PRODUCTS: Product[] = [
  { id: "p1", title: "Wireless Headphones", price: 99, rating: 4.5, category: "Electronics", image: "/images/headphones.png", stock: 12 },
  { id: "p2", title: "Smart Watch", price: 149, rating: 4.2, category: "Electronics", image: "/images/watch.png", stock: 8 },
  { id: "p3", title: "T‑Shirt (Unisex)", price: 19, rating: 4.1, category: "Apparel", image: "/images/tshirt.png", stock: 38 },
  { id: "p4", title: "Espresso Maker", price: 179, rating: 4.8, category: "Home", image: "/images/coffee.png", stock: 5 },
  { id: "p5", title: "Desk Lamp", price: 29, rating: 4.0, category: "Home", image: "/images/lamp.png", stock: 21 }
];
