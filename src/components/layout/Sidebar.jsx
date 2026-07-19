import { NavLink } from "react-router-dom";
import { NAVIGATION } from "../../constants/navigation";

export default function Sidebar() {
  const navClass = ({ isActive }) =>
    `block rounded-lg px-4 py-2 transition ${
      isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 border-r bg-white">
      <div className="border-b p-5">
        <h2 className="text-xl font-bold">Bolt Admin</h2>
      </div>

      <nav className="space-y-2 p-4">
        {NAVIGATION.map((item) => (
          <NavLink key={item.path} to={item.path} className={navClass}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
