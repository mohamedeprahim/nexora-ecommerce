"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="
      relative z-10 min-h-screen flex items-center px-6
      bg-white dark:bg-black
      text-black dark:text-white
    ">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">


        {/* Text */}

        <div>


          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="
              text-5xl md:text-7xl 
              font-bold 
              leading-tight
            "
          >

            Discover The Future Of

            <span className="text-purple-600 dark:text-purple-400">
              {" "}Shopping
            </span>

          </motion.h1>



          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="
              mt-6 
              text-gray-600 
              dark:text-gray-300
              text-lg
            "
          >

            Premium products with a modern shopping experience.
            Fast delivery and amazing quality.

          </motion.p>




          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >

            <Link
              href="/products"
              className="
                bg-purple-600
                text-white
                px-8
                py-3
                rounded-full
                hover:bg-purple-700
                transition
              "
            >
              Shop Now
            </Link>


          </motion.div>


        </div>





        {/* Image */}


        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="flex justify-center"
        >


          <div className="relative">


            <div className="
              absolute 
              inset-0 
              bg-purple-500 
              blur-3xl 
              opacity-30
              dark:opacity-40
              rounded-full
            " />


            <Image
              src="/images/product.png"
              width={500}
              height={500}
              alt="product"
              priority
              className="
                relative z-10 
                drop-shadow-2xl
              "
            />


          </div>


        </motion.div>


      </div>


    </section>
  );
}