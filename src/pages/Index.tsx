
// Landing page for ReviewSpark Engage

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MSMECategoryCard, MSMECATEGORIES } from "@/components/MSMECategoryCard";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="bg-[conic-gradient(at_top_left,_var(--tw-gradient-stops))] from-white via-indigo-50 to-purple-100 min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col items-center justify-center pt-12 max-w-5xl mx-auto fade-in">
        <section className="w-full text-center mt-2">
          <h1 className="text-5xl sm:text-6xl font-playfair font-extrabold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent mb-5 leading-tight drop-shadow-lg">AI-Powered Review Insights &<br /> Engagement for MSMEs</h1>
          <p className="mt-3 text-lg text-gray-700 max-w-2xl mx-auto">
            Harness the power of AI to understand your customers and automate engagement. <span className="font-semibold text-primary">Affordable for every MSME.</span>
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/review-insights">
              <button className="btn-gradient px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform">Try Review Insights
              </button>
            </Link>
            <Link to="/engagement">
              <button className="btn-gradient px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:scale-105 transition-transform">See Engagement Demo</button>
            </Link>
          </div>
        </section>

        <section className="w-full mt-20">
          <h2 className="text-3xl font-playfair font-semibold text-gray-800 text-center mb-7">Industries We Empower</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
            {MSMECATEGORIES.map(cat => (
              <Link to={`/category/${cat.name.replace(/\s+/g, "-").toLowerCase()}`} key={cat.name}>
                <MSMECategoryCard {...cat} />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
