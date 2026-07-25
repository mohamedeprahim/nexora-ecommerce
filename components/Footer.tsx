"use client";

import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="
      relative 
      z-10 
      mt-20 
      border-t 
      border-gray-200
      dark:border-white/10
      bg-gray-100
      dark:bg-white/5
      backdrop-blur-lg
      text-black
      dark:text-white
      "
    >

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">


        {/* Logo */}

        <div>

          <h2 className="
          text-3xl 
          font-bold 
          text-purple-600
          dark:text-purple-400
          ">
            Nexora
          </h2>


          <p className="
          mt-4 
          text-gray-600
          dark:text-gray-400
          ">
            Modern shopping experience with premium products
            and smooth user experience.
          </p>

        </div>





        {/* Shop */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Shop
          </h3>


          <ul className="
          space-y-3 
          text-gray-600
          dark:text-gray-400
          ">

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              All Products
            </li>

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              New Arrivals
            </li>

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              Best Sellers
            </li>

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              Offers
            </li>

          </ul>

        </div>






        {/* Support */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Support
          </h3>


          <ul className="
          space-y-3
          text-gray-600
          dark:text-gray-400
          ">

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              Contact Us
            </li>

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              Shipping
            </li>

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              Returns
            </li>

            <li className="hover:text-purple-600 dark:hover:text-white cursor-pointer transition">
              FAQ
            </li>

          </ul>

        </div>







        {/* Social */}

        <div>

          <h3 className="text-xl font-semibold mb-4">
            Follow Us
          </h3>


          <div className="
          flex 
          gap-5
          text-black
          dark:text-white
          ">


            <FaGithub
              className="
              text-3xl
              cursor-pointer
              hover:text-purple-600
              dark:hover:text-purple-400
              transition
              "
            />


            <FaLinkedin
              className="
              text-3xl
              cursor-pointer
              hover:text-purple-600
              dark:hover:text-purple-400
              transition
              "
            />


            <FaTwitter
              className="
              text-3xl
              cursor-pointer
              hover:text-purple-600
              dark:hover:text-purple-400
              transition
              "
            />


            <FaInstagram
              className="
              text-3xl
              cursor-pointer
              hover:text-purple-600
              dark:hover:text-purple-400
              transition
              "
            />


          </div>

        </div>


      </div>





      <div
        className="
        border-t
        border-gray-200
        dark:border-white/10
        py-5
        text-center
        text-gray-500
        "
      >
        © {new Date().getFullYear()} Nexora. All rights reserved.
      </div>


    </footer>
  );
}