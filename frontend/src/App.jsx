import { Routes,Route } from "react-router-dom"
import Laptops from "./components/Laptops"
import Navbar from "./components/Navbar1"
import Aboutus from "./pages/Aboutus"
import Home from "./pages/Home"
import Mouse from "./components/Mouse"
import Footer from "./pages/Footer"
import Mobiles from "./components/Mobiles"
import Ac from "./components/Ac"
import Login from "./components/Login"
import Register from "./components/Register"
import ViewDetails from "./pages/ViewDetails"
import CreateProduct from "./components/CreateProduct"
// import Contact from "../"
import Cart from "./pages/Cart"
function App() {
  return(
    <>
      <Navbar/>
      <Routes>
         <Route path="/" element={<Home/>}/>
         <Route path='/createProduct' element={<CreateProduct/>}/>
         <Route path="/about" element={<Aboutus/>}/>
         {/* <Route path="/contact" element={<ContactUs/>}/> */}
         <Route path="/laptop" element={<Laptops/>}/>
         <Route path="/mouse" element={<Mouse/>}/>
         <Route path="/mobile" element={<Mobiles/>}/>
         <Route path="/ac" element={<Ac/>}></Route>
         <Route path="/login" element={<Login/>}></Route>
         <Route path="/register" element={<Register/>}></Route>
         <Route path="/viewDetails/:id" element={<ViewDetails/>}/>
         <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer/>
      {/* <Laptops/> */}
    </>
  )
}

export default App
