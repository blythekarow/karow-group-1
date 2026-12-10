import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Placeholder page. Blythe is building the Commercialization Institute page separately.
const Institute = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-28 pb-20">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          The Commercialization Institute
        </h1>
        <p className="text-lg text-muted-foreground mt-4">Coming soon.</p>
      </div>
    </main>
    <Footer />
  </div>
);

export default Institute;
