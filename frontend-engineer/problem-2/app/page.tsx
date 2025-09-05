export default function Page() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Dashboard Overview</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {["Revenue", "Orders", "Customers"].map((k) => (
          <div key={k} className="bg-white rounded-2xl shadow p-4">
            <div className="text-sm text-slate-500">{k}</div>
            <div className="text-2xl font-bold mt-2">—</div>
          </div>
        ))}
      </div>
      <p className="text-slate-600">Use the sidebar to navigate through the demo features.</p>
    </div>
  );
}
