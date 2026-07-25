"use client";

import { useSearchParams } from "next/navigation";
import { useEffect,useState } from "react";
import ProductCard from "@/components/ProductCard";


export default function SearchPage(){

const params = useSearchParams();

const query = params.get("q");

const [products,setProducts]=useState<any[]>([]);



useEffect(()=>{

async function searchProducts(){

const res = await fetch(
`https://dummyjson.com/products/search?q=${query}`
);

const data = await res.json();

setProducts(data.products);

}


if(query){
searchProducts();
}


},[query]);



return (

<main className="
min-h-screen
bg-white
dark:bg-black
text-black
dark:text-white
px-6
py-32
">


<div className="max-w-7xl mx-auto">


<h1 className="text-5xl font-bold mb-12 text-center">

Search Results For:
<span className="text-purple-600">
{" "}{query}
</span>

</h1>


<div className="
grid
sm:grid-cols-2
md:grid-cols-3
lg:grid-cols-4
gap-8
">

{
products.map(product=>(
<ProductCard
key={product.id}
product={product}
/>
))
}


</div>


</div>


</main>

)

}