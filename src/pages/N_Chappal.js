import React from 'react'

import Footer from '../components/Footer'
import { Link } from 'react-router-dom'
import backgroundImg from "../Assests/images/product-background.jpg";


export default function N_Chappal({products}) {
  return (
    <>

    <div className="bg-amber-500 grid justify-start items-center p-10">
        <div className="">
          <h1 className="text-4xl font-bold text-white my-5 font-mono  flex justify-start">
            Norozi Chappal
          </h1>
                       
          <p className="text-lg text-white flex justify-start">
              <Link to="/">Home </Link> / Norozi Chappal
          </p>
        </div>
      
      </div>
      <div className="p-5" style={{ backgroundImage: `url(${backgroundImg})` }}>
      
              {/* Categories section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
                {products.slice(4,16).map((product) => (
                  <Link to={`/singleproduct/${product.id}`} key={product.id}>
                    <div className="bg-white  mt-8 rounded-lg md:h-full grid justify-center md:w-48 shadow hover:shadow-md transition cursor-pointer lg:m-5 p-2 ">
                      <img
                        src={product.img}
                        alt={product.Name}
                        className="w-full h-64 md:h-52 object-cover rounded transition duration-700 ease-in-out hover:scale-90 transform"
                      />
                      <h2 className="mt-5 text-3xl md:text-lg font-semibold text-center">
                        {product.Name}
                      </h2>
                      <h2 className=" text-base font-bold font-serif  text-amber-500 border-b-2 border-amber-500 text-center  w-20 mx-auto my-2 ">
                       Rs {product.price}
                      </h2>
                      <button className='bg-transparent font-black border border-black p-2 flex w-36 h-9 my-1 mx-auto font-serif  hover:bg-amber-400 hover:text-white'>Select options</button>
      
                    </div>
                  </Link>
                ))}
              </div>
            </div>
      <Footer/>
     </> 


  )
}
