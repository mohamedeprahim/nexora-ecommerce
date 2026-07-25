"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import toast from "react-hot-toast";

const CartContext = createContext<any>(null);



export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {


  const [cart, setCart] = useState<any[]>([]);



  // Load Cart

  useEffect(() => {

    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

  }, []);





  // Save Cart

  useEffect(() => {

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

  }, [cart]);







  // Add Product

  function addToCart(product:any) {


    setCart((prev)=>{


      const exist = prev.find(
        item => item.id === product.id
      );



      if(exist){

        return prev.map(item =>

          item.id === product.id

          ?

          {
            ...item,
            quantity: item.quantity + 1
          }

          :

          item

        );

      }




      return [
        ...prev,
        {
          ...product,
          quantity:1
        }
      ];


    });

    toast.success("Product added to cart 🛒");


  }









  // Increase Quantity

  function increaseQuantity(id:number){


    setCart((prev)=>

      prev.map(item =>

        item.id === id

        ?

        {
          ...item,
          quantity:item.quantity + 1
        }

        :

        item

      )

    );


  }








  // Decrease Quantity

  function decreaseQuantity(id:number){


    setCart((prev)=>


      prev
      .map(item =>

        item.id === id

        ?

        {
          ...item,
          quantity:item.quantity - 1
        }

        :

        item

      )

      .filter(item => item.quantity > 0)


    );


  }









  // Remove Product

  function removeFromCart(id:number){


    setCart((prev)=>

      prev.filter(
        item => item.id !== id
      )

    );


  }






  // Cart Items Count

  const cartCount = cart.reduce(
    (total,item)=>
      total + item.quantity,
    0
  );







  return (

    <CartContext.Provider

      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity
      }}

    >

      {children}

    </CartContext.Provider>

  );

}







export function useCart(){

  return useContext(CartContext);

}