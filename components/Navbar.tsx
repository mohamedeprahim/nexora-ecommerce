"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

import {
  Sun,
  Moon,
  ShoppingCart,
  Menu,
  X,
  User,
  Search
} from "lucide-react";


import { useEffect, useState } from "react";


export default function Navbar() {


  const { theme, setTheme } = useTheme();

  const { cart } = useCart();

  const router = useRouter();


  const [mounted, setMounted] = useState(false);

  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");



  useEffect(() => {
    setMounted(true);
  }, []);




  function handleSearch(e:React.KeyboardEvent<HTMLInputElement>){

    if(e.key === "Enter" && search.trim()){

      router.push(`/search?q=${search}`);

      setSearch("");

    }

  }




  return (

    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      border-b
      border-gray-200
      dark:border-white/10
      bg-white/70
      dark:bg-black/40
      backdrop-blur-lg
      text-black
      dark:text-white
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-4
        flex
        items-center
        justify-between
        gap-5
        "
      >



        {/* Logo */}

        <Link
          href="/"
          className="
          text-3xl
          font-bold
          text-purple-600
          dark:text-purple-400
          "
        >
          Nexora
        </Link>





        {/* Links */}

        <div
          className="
          hidden
          lg:flex
          items-center
          gap-7
          "
        >

          <Link href="/" className="hover:text-purple-600 transition">
            Home
          </Link>


          <Link href="/category/smartphones" className="hover:text-purple-600 transition">
            Smartphones
          </Link>


          <Link href="/category/laptops" className="hover:text-purple-600 transition">
            Laptops
          </Link>


          <Link href="/category/mobile-accessories" className="hover:text-purple-600 transition">
            Accessories
          </Link>


        </div>






        {/* Search */}

        <div
          className="
          hidden
          md:flex
          items-center
          bg-gray-100
          dark:bg-white/10
          rounded-xl
          px-3
          py-2
          flex-1
          max-w-xs
          "
        >

          <Search size={20}/>


          <input

            value={search}

            onChange={(e)=>setSearch(e.target.value)}

            onKeyDown={handleSearch}

            placeholder="Search..."

            className="
            bg-transparent
            outline-none
            px-3
            w-full
            text-sm
            "
          />


        </div>







        {/* Actions */}

        <div
          className="
          flex
          items-center
          gap-4
          "
        >



          <div
            className="
            hidden
            md:flex
            items-center
            gap-3
            "
          >


            <Link
              href="/login"
              className="
              flex
              items-center
              gap-2
              px-4
              py-2
              rounded-xl
              border
              border-gray-300
              dark:border-white/20
              hover:bg-gray-100
              dark:hover:bg-white/10
              transition
              "
            >

              <User size={18}/>

              Login

            </Link>



            <Link
              href="/register"
              className="
              px-4
              py-2
              rounded-xl
              bg-purple-600
              text-white
              hover:bg-purple-700
              transition
              "
            >

              Register

            </Link>


          </div>








          {/* Theme */}

          {
            mounted && (

              <button

              onClick={() =>
                setTheme(
                  theme === "dark"
                  ? "light"
                  : "dark"
                )
              }

              className="
              p-2
              rounded-full
              border
              border-gray-300
              dark:border-white/20
              bg-gray-100
              dark:bg-white/10
              hover:scale-110
              transition
              "

              >

              {
                theme === "dark"

                ?

                <Sun
                size={22}
                className="text-yellow-400"
                />

                :

                <Moon
                size={22}
                className="text-purple-600"
                />

              }


              </button>

            )
          }








          {/* Cart */}

          <Link
          href="/cart"
          className="relative"
          >

          <ShoppingCart size={25}/>


          {
            cart.length > 0 && (

              <span
              className="
              absolute
              -top-3
              -right-3
              bg-purple-600
              text-white
              text-xs
              w-5
              h-5
              rounded-full
              flex
              items-center
              justify-center
              "
              >
                {cart.length}
              </span>

            )
          }


          </Link>








          {/* Mobile */}

          <button
          onClick={()=>setOpen(!open)}
          className="md:hidden"
          >

          {
            open
            ?
            <X size={28}/>
            :
            <Menu size={28}/>
          }

          </button>



        </div>



      </div>

    </nav>

  );

}