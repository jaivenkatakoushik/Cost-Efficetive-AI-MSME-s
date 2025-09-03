
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MSMECATEGORIES } from "@/components/MSMECategoryCard";
import { useParams, Link } from "react-router-dom";

const demoInsights = [
  { label: "Positive Reviews", value: 85, color: "text-green-500" },
  { label: "Negative Reviews", value: 12, color: "text-red-500" },
  { label: "Neutral Reviews", value: 3, color: "text-gray-500" },
];

export default function Category() {
  const { name } = useParams<{ name: string }>();
  const categoryName = String(name)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (x) => x.toUpperCase());
  const cat =
    MSMECATEGORIES.find(
      (c) => c.name.toLowerCase() === categoryName.toLowerCase()
    ) || MSMECATEGORIES[0];

  return (
    <div className="min-h-screen flex flex-col bg-white/40">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto pt-16">
        <div className="glass-card px-7 py-8 text-center mt-6">
          <div className="flex justify-center mb-4">{cat.icon}</div>
          <h2 className="text-3xl font-semibold font-playfair">{cat.name}</h2>
          <p className="mt-2 text-gray-700 mb-8">{cat.description}</p>
          <h3 className="text-xl font-bold mt-6 mb-3">Sample Insights</h3>
          <div className="flex justify-center gap-5 mb-6">
            {demoInsights.map((ins) => (
              <div key={ins.label} className="glass-card pt-5 px-5 pb-3 min-w-[110px]">
                <div className={`font-bold text-2xl ${ins.color}`}>{ins.value}</div>
                <div className="text-xs text-gray-600 mt-1">{ins.label}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-7">
            <Link to="/review-insights">
              <button className="btn-gradient px-7 py-3 rounded-full font-semibold shadow-lg">See All Insights</button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
