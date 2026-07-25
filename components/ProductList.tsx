import { getProducts } from "@/lib/api";
import ProductCard from "./ProductCard";

export default async function ProductList() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product: any) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}