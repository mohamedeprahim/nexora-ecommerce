"use client";

import { useCart } from "@/context/CartContext";

export default function CartPage() {


  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  } = useCart();




  const total = cart.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.quantity,
    0
  );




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


      <div className="max-w-6xl mx-auto">



        <h1
          className="
          text-5xl
          font-bold
          mb-12
          text-center
          "
        >
          Your Cart 🛒
        </h1>





        {
          cart.length === 0 ? (

            <p
              className="
              text-center
              text-gray-600
              dark:text-gray-400
              text-xl
              "
            >
              Your cart is empty
            </p>


          ) : (


            <div className="space-y-6">



              {
                cart.map((item:any)=>(


                  <div
                    key={item.id}
                    className="
                    flex
                    flex-col
                    md:flex-row
                    items-center
                    gap-6
                    bg-gray-100
                    dark:bg-white/5
                    border
                    border-gray-200
                    dark:border-white/10
                    rounded-2xl
                    p-5
                    "
                  >



                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="
                      w-32
                      h-32
                      object-contain
                      bg-white
                      rounded-xl
                      "
                    />





                    <div className="flex-1">


                      <h2 className="text-xl font-bold">
                        {item.title}
                      </h2>




                      <p
                        className="
                        text-purple-600
                        dark:text-purple-400
                        text-lg
                        mt-2
                        "
                      >
                        ${item.price}
                      </p>






                      {/* Quantity */}

                      <div className="flex items-center gap-4 mt-4">


                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          className="
                          w-10
                          h-10
                          rounded-lg
                          bg-gray-200
                          dark:bg-white/10
                          hover:bg-purple-600
                          hover:text-white
                          transition
                          "
                        >
                          -
                        </button>





                        <span className="text-xl font-bold">
                          {item.quantity}
                        </span>





                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          className="
                          w-10
                          h-10
                          rounded-lg
                          bg-gray-200
                          dark:bg-white/10
                          hover:bg-purple-600
                          hover:text-white
                          transition
                          "
                        >
                          +
                        </button>


                      </div>




                    </div>







                    <div className="text-center">


                      <p className="text-xl font-bold mb-4">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>





                      <button
                        onClick={() =>
                          removeFromCart(item.id)
                        }
                        className="
                        bg-red-600
                        text-white
                        px-5
                        py-3
                        rounded-xl
                        hover:bg-red-700
                        transition
                        "
                      >
                        Remove
                      </button>



                    </div>




                  </div>


                ))
              }





              <div
                className="
                mt-10
                border-t
                border-gray-200
                dark:border-white/10
                pt-8
                "
              >



                <h2 className="text-3xl font-bold">
                  Total: ${total.toFixed(2)}
                </h2>





                <button
                  className="
                  mt-6
                  w-full
                  bg-purple-600
                  text-white
                  py-4
                  rounded-xl
                  text-lg
                  hover:bg-purple-700
                  transition
                  "
                >
                  Checkout
                </button>



              </div>



            </div>


          )
        }



      </div>


    </main>

  );
}