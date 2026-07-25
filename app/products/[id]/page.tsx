"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "@/context/CartContext";


export default function ProductDetails() {


const params = useParams();

const id = params.id;


const { addToCart } = useCart();


const [product,setProduct] = useState<any>(null);

const [quantity,setQuantity] = useState(1);

const [selectedImage,setSelectedImage] = useState("");





useEffect(()=>{


async function getProduct(){


const res = await fetch(
`https://dummyjson.com/products/${id}`
);


const data = await res.json();


setProduct(data);

setSelectedImage(data.thumbnail);


}



if(id){

getProduct();

}


},[id]);






if(!product){

return(

<main className="
min-h-screen
bg-white
dark:bg-black
flex
items-center
justify-center
text-3xl
text-black
dark:text-white
">

Loading...

</main>

)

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


<div className="
max-w-7xl
mx-auto
grid
md:grid-cols-2
gap-12
">





{/* Images */}


<div>


<div
className="
bg-gray-100
dark:bg-white
rounded-3xl
p-10
flex
items-center
justify-center
h-[500px]
"
>


<img
src={selectedImage}
alt={product.title}
className="
h-full
object-contain
"
/>


</div>





<div className="
flex
gap-4
mt-6
overflow-x-auto
">


{
product.images.map((img:string,index:number)=>(

<img

key={index}

src={img}

onClick={()=>setSelectedImage(img)}

className="
w-20
h-20
object-contain
bg-gray-100
dark:bg-white
rounded-xl
p-2
cursor-pointer
border-2
border-transparent
hover:border-purple-600
transition
"

/>

))

}


</div>


</div>







{/* Details */}


<div>



<p className="
text-purple-600
dark:text-purple-400
text-lg
">

{product.brand}

</p>





<h1 className="
text-4xl
font-bold
mt-3
">

{product.title}

</h1>






<div className="flex gap-5 mt-5">


<span className="text-yellow-400">
⭐ {product.rating}
</span>


<span className="
text-gray-600
dark:text-gray-400
">

Stock: {product.stock}

</span>


</div>







<h2 className="
text-5xl
font-bold
text-purple-600
dark:text-purple-400
mt-8
">

${product.price}

</h2>







<p className="
mt-8
leading-8
text-gray-600
dark:text-gray-400
">

{product.description}

</p>







{/* Quantity */}


<div className="
flex
items-center
gap-5
mt-8
">


<button

onClick={()=>setQuantity(Math.max(1,quantity-1))}

className="
px-5
py-3
rounded-lg
bg-gray-200
dark:bg-white/10
"

>
-

</button>



<span className="text-2xl">

{quantity}

</span>




<button

onClick={()=>setQuantity(quantity+1)}

className="
px-5
py-3
rounded-lg
bg-gray-200
dark:bg-white/10
"

>
+

</button>


</div>







<button

onClick={()=>addToCart({
...product,
quantity
})}

className="
mt-8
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

Add To Cart 🛒

</button>








<button

className="
mt-4
w-full
border
border-purple-500
py-4
rounded-xl
hover:bg-purple-600
hover:text-white
transition
"

>

❤️ Add To Wishlist

</button>




</div>



</div>


</main>


);


}