
import React from "react";
import API from "../api";
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
export default function Home() {
const [cartMessage, setCartMessage] = useState('')
const [adding, setAdding] = useState(null)
const [product, setProduct] = useState([])

  console.log(product)

  useEffect(()=>{
      fetchProducts()
  },[])

  // const available = product.isActive === true && inStock
  // let buttonLabel = 'Add to cart'

  const fetchProducts =async()=>{
       const data=await API.get('/product');
      //  console.log(data.data.products)
       setProduct(data.data.products)
  }

   //add to cart
 async function handleAddToCart(product) {

  if (
    adding ||
    !product.isActive ||
    product.quantity < 1
  ) return

  setAdding(product._id)
  setCartMessage('')

  try {

    await API.post('/cart/items', {
      productId: product._id
    })

    setCartMessage(`${product.name} added to cart.`)

  } catch (error) {

    setCartMessage(
      error.response?.status === 401
        ? 'Please login first.'
        : error.response?.data?.message ||
          'Could not add product.'
    )

  } finally {

    setAdding(null)

  }
}
  return (
    <div className="bg-gray-400 min-h-screen">

      {/* ================= HERO BANNER ================= */}
      <section className="relative w-full h-[450px] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600"
          alt="Shopping Banner"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Banner Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">

            <p className="text-lg mb-2">
              Welcome to ApniMarket
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Everything You Need,
              <br />
              All in One Place
            </h1>

            <p className="text-lg md:text-xl mb-6 max-w-xl">
              Discover amazing products at the best prices.
              Shop laptops, electronics, home appliances and more.
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-lg font-semibold transition duration-300">
              Shop Now
            </button>

          </div>
        </div>

      </section>


      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="text-center mb-10">

          <p className="text-blue-600 font-semibold">
            OUR PRODUCTS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-3">
            Check out some of our most popular products
          </p>

        </div>


        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {product.slice(0, 4).map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md overflow-hidden
                         hover:shadow-xl hover:-translate-y-1
                         transition duration-300"
            >

              {/* Product Image */}
              <div className="bg-gray-100 p-5">

                <img
                  src={product.image[0]?.url}
                  alt={product.name}
                  className="w-full h-52 object-contain"
                />

              </div>


              {/* Product Details */}
              <div className="p-5">

                <p className="text-sm text-blue-600 font-medium mb-1">
                  {product.category}
                </p>

                <h3 className="text-lg font-bold text-gray-800">
                  {product.name}
                </h3>

                <p className="text-xl font-bold text-gray-900 mt-3">
                  {product.price}
                </p>

              <button
  type="button"

  disabled={
    !product.isActive ||
    product.quantity < 1 ||
    adding === product._id
  }

  onClick={() => handleAddToCart(product)}

  className="mt-5 w-full rounded-xl
             bg-blue-700 px-5 py-3
             font-semibold text-white
             hover:bg-blue-800
             disabled:cursor-not-allowed
             disabled:bg-slate-200
             disabled:text-slate-600"
>
  {adding === product._id
    ? 'Adding...'
    : !product.isActive
    ? 'Unavailable'
    : product.quantity < 1
    ? 'Out of Stock'
    : 'Add to Cart'}
</button>
                 

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= SHOP BY CATEGORY ================= */}
      <section className="bg-white py-12">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Shop By Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            <div className="bg-gray-100 p-6 rounded-xl text-center hover:bg-blue-50 transition cursor-pointer">
              <h3 className="text-xl font-bold">Laptops</h3>
              <p className="text-gray-500 mt-2">
                Latest laptops
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl text-center hover:bg-blue-50 transition cursor-pointer">
              <h3 className="text-xl font-bold">Mobiles</h3>
              <p className="text-gray-500 mt-2">
                Smartphones & accessories
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl text-center hover:bg-blue-50 transition cursor-pointer">
              <h3 className="text-xl font-bold">AC</h3>
              <p className="text-gray-500 mt-2">
                Cooling solutions
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl text-center hover:bg-blue-50 transition cursor-pointer">
              <h3 className="text-xl font-bold">Accessories</h3>
              <p className="text-gray-500 mt-2">
                Gadgets & accessories
              </p>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

