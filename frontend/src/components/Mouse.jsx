import Layout from "./Layout"
import API from '../api'
import { useState,useEffect } from "react";
export default function Mouse() {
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
      const mouses=product.filter((cur)=>cur.category=="Mouse")
      
  return (
    <>
   <h2 className="text-center bg-gray-400 w-full mt-2 p-2 font-bold text-xl">Popular Mouse</h2>
    <div className="flex flex-wrap justify-center">
        
      {mouses.map((cur)=>(
            <Layout name={cur}/>
      ))}
    </div>
    </>
  )
}
