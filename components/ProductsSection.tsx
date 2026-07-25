"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";


export default function ProductsSection() {


  const [products, setProducts] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");



  useEffect(() => {


    async function getProducts() {


      try {


        const res = await fetch(
          "https://dummyjson.com/products/category/smartphones"
        );


        if(!res.ok){
          throw new Error("Failed to fetch products");
        }


        const data = await res.json();


        setProducts(data.products);


      } catch(err) {


        setError("Something went wrong");


      } finally {


        setLoading(false);


      }


    }



    getProducts();


  }, []);





  return (

    <section
      className="
      relative
      z-10
      py-20
      px-6
      bg-white
      dark:bg-black
      text-black
      dark:text-white
      "
    >


      <div className="max-w-7xl mx-auto">



        <h2
          className="
          text-5xl
          font-bold
          text-center
          mb-4
          "
        >
          Latest Smartphones
        </h2>




        <p
          className="
          text-gray-600
          dark:text-gray-400
          text-center
          mb-12
          "
        >
          Discover the newest technology with Nexora
        </p>






        {
          error && (

            <p className="text-center text-red-500 text-xl">
              {error}
            </p>

          )
        }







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
          loading ?


          Array.from({length:8}).map((_,index)=>(

            <div
              key={index}
              className="
              h-96
              rounded-2xl
              bg-gray-200
              dark:bg-white/10
              animate-pulse
              "
            >

            </div>

          ))



          :



          products.map((product)=>(

            <ProductCard
              key={product.id}
              product={product}
            />

          ))


        }



        </div>




      </div>


    </section>

  );

}