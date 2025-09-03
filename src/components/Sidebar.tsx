
import { FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { MSMECATEGORIES } from "./MSMECategoryCard";
import { Home } from "lucide-react";

const Sidebar: FC = () => {
  const location = useLocation();
  return (
    <aside className="hidden md:flex flex-col bg-white/60 backdrop-blur-lg border-r border-gray-200 min-w-[235px] h-screen px-4 py-6 shadow-glass z-20">
      <Link to="/" className="mb-6 flex items-center gap-2 font-playfair text-xl text-primary">
        <Home className="text-primary" size={24} /> MSME AI Suite
      </Link>
      <div className="font-semibold text-xs text-gray-500 mb-2 pl-1">CATEGORIES</div>
      <nav className="flex flex-col space-y-1">
        {MSMECATEGORIES.map((cat) => (
          <Link
            key={cat.name}
            to={`/category/${cat.name.replace(/\s+/g, "-").toLowerCase()}`}
            className={`flex items-center gap-2 px-2 py-2 rounded-lg transition-colors ${
              location.pathname.includes(cat.name.replace(/\s+/g, "-").toLowerCase()) ?
                "bg-primary/10 text-primary font-bold" : "hover:bg-primary/5 text-gray-800"
            }`}
          >
            {cat.icon}
            <span className="text-sm">{cat.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};
export default Sidebar;
