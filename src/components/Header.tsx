
import { Link } from "react-router-dom";

const Header = () => (
  <header className="w-full bg-white/80 backdrop-blur border-b border-gray-200 py-4 px-6 flex justify-between items-center glass-card z-10">
    <Link to="/">
      <span className="text-2xl font-playfair font-bold text-primary tracking-tight">ReviewSpark Engage</span>
    </Link>
    <nav className="flex gap-5">
      <Link to="/review-insights" className="font-semibold text-gray-700 hover:text-primary transition-colors">Review Insights</Link>
      <Link to="/engagement" className="font-semibold text-gray-700 hover:text-primary transition-colors">Engagement</Link>
      <Link to="/about" className="font-semibold text-gray-700 hover:text-primary transition-colors">About</Link>
      <Link to="/contact" className="font-semibold text-gray-700 hover:text-primary transition-colors">Contact</Link>
    </nav>
  </header>
);

export default Header;
