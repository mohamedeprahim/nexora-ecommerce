import BackgroundAnimation from "@/components/BackgroundAnimation";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import Footer from "@/components/Footer";
import Categories from "@/components/Categories";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      <BackgroundAnimation />

      <Navbar />

      <Hero />

      <Categories />

      <ProductsSection />

      <Footer />

    </main>
  );
}