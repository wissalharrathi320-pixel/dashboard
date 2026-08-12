import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { label: "Tableau de bord", path: "/" },
    { label: "Véhicules", path: "/vehicles" },
    { label: "Trajets & GPS", path: "/trips" },
    { label: "Dépenses & Rapports", path: "/expenses" },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4">
      <div className="text-xl font-bold p-4 text-blue-400 border-b border-slate-800">
        Flotte & Transport
      </div>
      <nav className="mt-6 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              location.pathname === item.path
                ? "bg-blue-600 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}