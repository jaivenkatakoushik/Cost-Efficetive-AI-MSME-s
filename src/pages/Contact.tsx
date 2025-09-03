
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-2xl mx-auto pt-16">
        <section className="glass-card px-8 py-9 mt-8 text-center">
          <h1 className="text-3xl font-playfair font-bold mb-2">Contact Us</h1>
          <p className="mb-5 text-gray-700">Reach out to learn how ReviewSpark Engage can help your MSME.</p>
          {submitted ? (
            <div className="text-green-600 font-semibold my-8">Thank you! We'll reply soon.</div>
          ) : (
            <form className="flex flex-col gap-5 items-center" onSubmit={handleSubmit}>
              <input required type="text" name="name" placeholder="Your Name" className="w-72 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary font-medium outline-none" />
              <input required type="email" name="email" placeholder="Your Email" className="w-72 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary font-medium outline-none" />
              <textarea required name="message" placeholder="Your Message" rows={4} className="w-72 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary font-medium outline-none resize-none" />
              <button type="submit" className="btn-gradient px-7 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform">Send Message</button>
            </form>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
