"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";


export default function SearchContent() {


  const searchParams = useSearchParams();

  const query = searchParams.get("q");

  const [products, setProducts] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);





  useEffect(() => {


    async function searchProducts(){


      if(!query){

        setProducts([]);

        setLoading(false);

        return;

      }



      try{


        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );


        const data = await res.json();


        setProducts(data.products);



      }catch(error){


        console.log(error);


      }finally{


        setLoading(false);


      }


    }



    searchProducts();



  },[query]);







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
          "
        >

          Search Results For:
          <span className="
          text-purple-600
          dark:text-purple-400
          ">
            {" "}
            {query}
          </span>

        </h1>






        {
          loading ? (


            <div className="
            grid
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-8
            ">


              {
                Array.from({length:8}).map((_,i)=>(

                  <div
                  key={i}
                  className="
                  h-96
                  rounded-2xl
                  bg-gray-200
                  dark:bg-white/10
                  animate-pulse
                  "
                  />


                ))
              }


            </div>



          )



          : products.length === 0 ? (


            <p className="
            text-center
            text-xl
            text-gray-500
            dark:text-gray-400
            ">

              No products found 😢

            </p>


          )



          : (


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


          )

        }



      </div>


    </main>


  );


}