import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState, useRef } from "react";
import { Star, MessageCircle, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ReviewStats {
  positive_reviews: number;
  negative_reviews: number;
  total_reviews: number;
}

export default function ReviewInsights() {
  const [stats, setStats] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    console.log("File selected:", file.name);
    
    if (file.type !== "text/csv") {
      toast({
        title: "Invalid file type",
        description: "Please upload a CSV file",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://127.0.0.1:8000/predict/', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze reviews');
      }

      const data: ReviewStats = await response.json();
      setStats(data);
      toast({
        title: "Success!",
        description: "Reviews have been analyzed successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to analyze reviews. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const triggerFileInput = () => {
    console.log("Button clicked");
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto pt-16">
        <section className="glass-card px-8 py-9 mt-8">
          <h1 className="text-3xl font-playfair font-bold mb-2 flex items-center gap-3">
            <Star className="text-primary" size={30} /> Review Classification & Insights
          </h1>
          <p className="mb-6 text-gray-700">
            Upload customer reviews and see AI-powered sentiment insights.
          </p>

          {stats && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-green-50">
                  <div className="text-2xl font-bold text-green-600">{stats.positive_reviews}</div>
                  <div className="text-sm text-green-700">Positive Reviews</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-red-50">
                  <div className="text-2xl font-bold text-red-600">{stats.negative_reviews}</div>
                  <div className="text-sm text-red-700">Negative Reviews</div>
                </div>
              </CardContent>
              <CardContent className="text-center pt-4">
                <p className="text-md text-gray-600">
                  Total Reviews: <span className="font-bold">{stats.total_reviews}</span>
                </p>
              </CardContent>
            </Card>
          )}

          <div className="mt-6 text-center">
            <input
              type="file"
              onChange={handleFileUpload}
              className="hidden"
              id="review-upload"
              ref={fileInputRef}
              accept=".csv"
            />
            <Button 
              variant="default" 
              className="px-7 py-3 rounded-full font-semibold shadow-lg"
              onClick={triggerFileInput}
              disabled={loading}
            >
              <Upload className="mr-2" />
              {loading ? "Analyzing..." : "Upload Reviews (CSV)"}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}