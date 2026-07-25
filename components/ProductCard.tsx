"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";


interface Product {

  id:number;
  title:string;
  price:number;
  thumbnail:string;
  brand:string;

}



export default function ProductCard({
  product
}:{
  product:Product
}) {


  const { addToCart } = useCart();

  const [added,setAdded] = useState(false);



  function handleCart(e:React.MouseEvent){

    e.preventDefault();


    addToCart(product);


    setAdded(true);


    setTimeout(()=>{

      setAdded(false);

    },1500);


  }





return (


<Link
href={`/products/${product.id}`}
>


<div
className="
group
cursor-pointer
rounded-2xl
border
border-gray-200
dark:border-white/10
bg-white
dark:bg-white/5
backdrop-blur-lg
p-5
transition
duration-300
hover:-translate-y-3
hover:border-purple-500
shadow-sm
dark:shadow-none
"
>




<div
className="
h-64
rounded-xl
bg-gray-100
dark:bg-white
flex
items-center
justify-center
overflow-hidden
"
>


<img

src={product.thumbnail}

alt={product.title}

className="
h-full
w-full
object-contain
p-5
transition
duration-500
group-hover:scale-110
"

/>


</div>






<p
className="
mt-5
text-sm
text-purple-600
dark:text-purple-400
"
>

{product.brand}

</p>






<h3
className="
mt-2
text-lg
font-semibold
line-clamp-2
"
>

{product.title}

</h3>






<p
className="
mt-4
text-2xl
font-bold
text-purple-600
dark:text-purple-400
"
>

${product.price}

</p>








<button

onClick={handleCart}

className="
mt-5
w-full
flex
items-center
justify-center
gap-2
rounded-xl
bg-purple-600
py-3
text-white
font-medium
hover:bg-purple-700
transition
"

>


<ShoppingCart size={20}/>


{
added
?
"Added ✓"
:
"Add To Cart"
}


</button>






</div>


</Link>


);


}