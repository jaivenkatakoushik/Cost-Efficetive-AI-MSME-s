
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto pt-16">
        <section className="glass-card px-8 py-9 mt-8 text-center">
          <h1 className="text-3xl font-playfair font-bold mb-3">Our Mission</h1>
          <p className="text-gray-700 mb-6">
            We're dedicated to democratizing affordable AI for small & medium businesses everywhere. Our tools empower MSMEs—across industries—to harness reviews and automate customer engagement, leveling the playing field.
          </p>
          <h2 className="text-xl font-playfair font-semibold mt-8 mb-1">Meet the Team</h2>
          <div className="flex flex-col items-center gap-5 mt-3">
            <div>
              <div className="font-bold text-primary">J Sikindar</div>
              <div className="text-gray-600 text-sm">Final Year, [CSE  / SRM University AP]</div>
              <div className="font-bold text-primary">J Koushik</div>
              <div className="text-gray-600 text-sm">Final Year, [CSE  / SRM University AP]</div>
              <div className="font-bold text-primary">P J V Koushik</div>
              <div className="text-gray-600 text-sm">Final Year, [CSE  / SRM University AP]</div>
              <div className="font-bold text-primary">K Karthik</div>
              <div className="text-gray-600 text-sm">Final Year, [CSE  / SRM University AP]</div>
            </div>
            <div className="italic text-gray-500">"Building with passion, curiosity, and purpose."</div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
