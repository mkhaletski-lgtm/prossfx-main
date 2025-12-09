import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Advantages from "@/components/Advantages";
import Services from "@/components/Services";
import FAQ from "@/components/FAQ";
import Advisor from "@/components/Advisor";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Advantages />
      <Services />
      <FAQ />
      <Advisor />
      <Footer />
    </div>
  );
};

export default Index;
