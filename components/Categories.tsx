"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  {
    title: "Smartphones",
    icon: "📱",
    slug: "smartphones",
  },
  {
    title: "Laptops",
    icon: "💻",
    slug: "laptops",
  },
  {
    title: "Headphones",
    icon: "🎧",
    slug: "mobile-accessories",
  },
  {
    title: "Smart Watches",
    icon: "⌚",
    slug: "mens-watches",
  },
];


export default function Categories() {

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


        <h2 className="
          text-5xl 
          font-bold 
          text-center 
          mb-12
        ">
          Explore Categories
        </h2>




        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">


          {categories.map((item, index) => (


            <Link
              key={item.title}
              href={`/category/${item.slug}`}
            >


              <motion.div

                initial={{
                  opacity: 0,
                  y: 30
                }}

                whileInView={{
                  opacity: 1,
                  y: 0
                }}

                transition={{
                  duration: 0.5,
                  delay: index * 0.1
                }}

                className="
                cursor-pointer
                rounded-2xl
                border
                border-gray-200
                dark:border-white/10
                bg-gray-100
                dark:bg-white/5
                backdrop-blur-lg
                p-8
                text-center
                hover:-translate-y-2
                hover:border-purple-500
                transition
                "
              >


                <div className="text-5xl">
                  {item.icon}
                </div>



                <h3 className="
                  mt-5
                  text-xl
                  font-semibold
                ">
                  {item.title}
                </h3>


              </motion.div>


            </Link>


          ))}


        </div>


      </div>


    </section>

  );
}