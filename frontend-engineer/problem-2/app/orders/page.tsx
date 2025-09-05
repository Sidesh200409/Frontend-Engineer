import { ORDERS } from "../../data/orders";

export default function Orders() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Order History</h1>
      <table className="w-full bg-white rounded-2xl shadow overflow-hidden">
        <thead className="bg-slate-50">
          <tr>
            <th className="text-left p-3">Order</th>
            <th className="text-left p-3">Date</th>
            <th className="text-left p-3">Status</th>
            <th className="text-left p-3">Items</th>
            <th className="text-left p-3">Total</th>
          </tr>
        </thead>
        <tbody>
          {ORDERS.map(o => (
            <tr key={o.id} className="border-t">
              <td className="p-3 font-medium">{o.id}</td>
              <td className="p-3">{o.date}</td>
              <td className="p-3">{o.status}</td>
              <td className="p-3">{o.items}</td>
              <td className="p-3">${o.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
