import Layout from "./Layout"
import { products } from "../data/product";
import { useState,useEffect } from "react";
import API from "../api";
export default function Ac() {

  const[product,setProduct]=useState([]);
   useEffect(()=>{
      fetchProducts()
  },[])

  const fetchProducts =async()=>{
       const data=await API.get('/product');
      //  console.log(data.data.products)
       setProduct(data.data.products)
  }
  const acs=product.filter((cur)=>cur.category=="Ac")
  // console.log(laptops)
  return (
    <>
    <h2 className="text-center bg-gray-400 w-full mt-2 p-2 font-bold text-xl">Popular Acs</h2>
    <div className="flex flex-wrap justify-center">
        
      {acs.map((cur)=>(
            <Layout name={cur}/>
      ))}
    </div>
    </>
  )
}
