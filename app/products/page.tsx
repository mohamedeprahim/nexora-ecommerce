import Navbar from "@/components/Navbar";
import ProductList from "@/components/ProductList";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-32">

      <Navbar />

      <h1 className="text-5xl font-bold text-center mb-12">
        Our Products
      </h1>

      <ProductList />

    </main>
  );
}