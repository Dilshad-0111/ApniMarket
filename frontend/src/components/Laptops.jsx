import Layout from "./Layout"

import { useEffect, useState } from "react"
import API from "../api"

export default function Laptops() {
  const[product,setProduct]=useState([]);
  console.log(product)

  useEffect(()=>{
      fetchProducts()
  },[])

  const fetchProducts =async()=>{
       const data=await API.get('/product');
      //  console.log(data.data.products)
       setProduct(data.data.products)
  }
  const laptops=product.filter((cur)=>cur.category=="Laptop")
  console.log(laptops)
  return (
    <>
    <h2 className="text-center bg-gray-400 w-full mt-2 p-2 font-bold text-xl">Popular laptops</h2>
    <div className="flex flex-wrap justify-center">
        
      {laptops.map((cur)=>(
            <Layout name={cur}/>
      ))}
    </div>
    </>
  )
}
