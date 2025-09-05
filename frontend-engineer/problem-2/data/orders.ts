export type Order = {
  id: string;
  date: string;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  total: number;
  items: number;
};
export const ORDERS: Order[] = [
  { id: "o-1001", date: "2025-08-22", status: "Delivered", total: 248, items: 3 },
  { id: "o-1002", date: "2025-08-23", status: "Shipped", total: 99, items: 1 },
  { id: "o-1003", date: "2025-08-30", status: "Processing", total: 67, items: 2 }
];
