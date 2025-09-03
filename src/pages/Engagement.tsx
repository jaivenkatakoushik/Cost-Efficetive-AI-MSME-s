import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, Users, Copy, CheckCircle } from "lucide-react";

export default function Engagement() {
  const [formData, setFormData] = useState({
    prompt: "",
    category: "",
    businessName: ""
  });
  const [generatedContent, setGeneratedContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const categories = [
    "Hotels",
    "Software Services",
    "Food Delivery",
    "Healthcare Clinics",
    "Book Stores",
    "Beauty & Salons",
    "Fitness Center",
    "Pet Store",
    "Educational Services",
    "Clothing Boutiques"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("business_name", formData.businessName);
      formDataToSend.append("category", formData.category);
      formDataToSend.append("prompt", formData.prompt);
  
      const response = await fetch('http://127.0.0.1:8000/generate-email', {
        method: 'POST',
        body: formDataToSend,
      });
  
      const data = await response.json();
      
      // Mock response for demo purposes
      // await new Promise(resolve => setTimeout(resolve, 1500));
      // const mockResponse = generateMockResponse(formData);
      setGeneratedContent(data.generated_email);
    } catch (error) {
      console.error("Error generating content:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateMockResponse = (data) => {
    const { prompt, category, businessName } = data;
    let response = "";
    
    if (category === "Hotels") {
      response = `Dear valued guest, ${businessName} would like to thank you for your stay! Enjoy 15% off your next booking when you refer a friend. Luxury awaits you again!`;
    } else if (category === "Food Delivery") {
      response = `${businessName} misses you! Order your favorite meal today and get free delivery. Use code WELCOME20 for an additional 20% off your order!`;
    } else {
      response = `Thank you for choosing ${businessName}! We appreciate your business and would love to offer you a special discount on your next purchase. Stay connected for more exclusive offers tailored just for you!`;
    }
    
    return response + (prompt ? ` ${prompt}` : "");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto pt-16 px-4">
        <section className="glass-card px-8 py-9 mt-8">
          <h1 className="text-3xl font-playfair font-bold mb-2 flex items-center gap-3">
            <Mail className="text-primary" size={30} /> Customer Engagement Automation (Demo)
          </h1>
          <p className="mb-6 text-gray-700">
            Our LLM-powered engine can generate and automate targeted campaigns for your MSME. See a sample below:
          </p>
          <div className="mb-5 rounded-lg bg-accent/10 px-7 py-5 flex items-center gap-4 shadow-card">
            <Users className="text-accent" size={28} />
            <div className="flex-1">
              <div className="font-semibold text-primary mb-1">Campaign: "Loyalty Thank You"</div>
              <div className="text-gray-700 text-sm">
                "Hi there! As a valued customer, we're excited to offer you a special reward. Click below to claim your thank you voucher and discover our summer offers..."
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold mb-4">Create Your Campaign</h2>
            
            <div className="space-y-2">
              <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">Business Name</label>
              <input
                type="text" 
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="Enter your business name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                required
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">Custom Prompt (Optional)</label>
              <textarea
                id="prompt"
                name="prompt"
                value={formData.prompt}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                placeholder="Add any specific details or instructions"
              />
            </div>
            
            <div className="mt-6 text-center">
              <button 
                type="submit" 
                className="btn-gradient px-7 py-3 rounded-full font-semibold shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? "Generating..." : "Generate Campaign"}
              </button>
            </div>
          </form>
          
          {generatedContent && (
            <div className="mt-8 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-lg">Generated Campaign</h3>
                <button 
                  onClick={copyToClipboard} 
                  className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  {copied ? (
                    <>
                      <CheckCircle size={16} />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="p-4 bg-gray-50 rounded-md text-gray-800">
                {generatedContent}
              </div>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}