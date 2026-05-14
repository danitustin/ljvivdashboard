export default function Sidebar() {
  const items = [
    { label: "Overview", active: true },
    { label: "Metrics", active: false },
    { label: "Reports", active: false },
    { label: "Settings", active: false },
  ];

  return (
    <aside className="w-56 bg-slate-900 text-slate-100 p-6 hidden md:flex md:flex-col">
      <div className="text-xl font-semibold mb-8">LJViv</div>
      <nav className="space-y-1">
        {items.map((item) => (
          <a
            key={item.label}
            href="#"
            className={
              "block px-3 py-2 rounded-md text-sm " +
              (item.active
                ? "bg-slate-800 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white")
            }
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
