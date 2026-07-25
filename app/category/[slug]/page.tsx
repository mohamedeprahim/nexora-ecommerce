"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";

export default function CategoryPage() {

  const params = useParams();

  const slug = params.slug as string;

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    async function getCategoryProducts() {

      try {

        const res = await fetch(
          `https://dummyjson.com/products/category/${slug}`
        );

        const data = await res.json();

        setProducts(data.products);


      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    }



    if (slug) {
      getCategoryProducts();
    }


  }, [slug]);






  if (loading) {

    return (

      <main
        className="
        min-h-screen
        bg-white
        dark:bg-black
        text-black
        dark:text-white
        flex
        items-center
        justify-center
        "
      >

        <h1 className="text-3xl">
          Loading...
        </h1>


      </main>

    );

  }







  return (

    <main
      className="
      min-h-screen
      bg-white
      dark:bg-black
      text-black
      dark:text-white
      px-6
      py-32
      "
    >


      <div className="max-w-7xl mx-auto">



        <h1
          className="
          text-5xl
          font-bold
          text-center
          mb-12
          capitalize
          "
        >
          {slug}
        </h1>





        <div
          className="
          grid
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-8
          "
        >



          {
            products.map((product)=>(

              <ProductCard
                key={product.id}
                product={product}
              />

            ))
          }



        </div>



      </div>


    </main>

  );
}