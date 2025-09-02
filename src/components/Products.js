import React from "react";
import backgroundImg from "../Assests/images/product-background.jpg";
import { Link } from "react-router-dom";

export default function Products({ products }) {
  return (
    <div className="p-5" style={{ backgroundImage: `url(${backgroundImg})` }}>
      <div class="grid grid-rows-2 justify-center items-center">
        <h2 className=" text-2xl md:text-3xl font-bold ml-14 "> Our Categories</h2>
        <h3 className="text-stone-400">
          Lots of new products and product collections
        </h3>
      </div>

      {/** Categories section */}
      <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-4  p-4 ">
        {products.slice(0,8).map((product) => (
                    <Link to={`/singleproduct/${product.id}`} key={product.id}>

              <div
            key={product.id}
            className=" bg-white h-96 mt-8   rounded-lg md:h-80 md:w-48 shadow hover:shadow-md transition cursor-pointer  lg:m-5" 
          >
            <img
              src={product.img}
              alt={product.Name}
              className="w-full h-64 md:h-52 object-cover rounded transition duration-700 ease-in-out hover:scale-90 transform"
            />
            <h2 className="mt-5 text-3xl md:text-lg font-semibold text-center">
              {product.Name}
            </h2>
          </div>
          </Link>
        ))}
      </div>

  {/** Categories section end */}

      {/** Zalmi chappal setion */}


      <div class="flex justify-start  p-4">
        <h2 className="text-3xl font-bold">Zalmi Chappals</h2>
      </div>
      <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-4  p-4 ">
        {products.slice(8,12).map((product,index) => (
          <Link to={`/singleproduct/${product.id}`} key={product.id}>

              <div
            key={product.id}
            className=" bg-white h-96 mt-8   rounded-lg md:h-80 md:w-48 shadow hover:shadow-md transition cursor-pointer  lg:m-5" 
          >
            <img
              src={product.img}
              alt={product.Name}
              className="w-full h-64 md:h-52 object-cover rounded transition duration-700 ease-in-out hover:scale-90 transform"
            />
            <h2 className="mt-5 text-2xl md:text-lg font-semibold text-center">
              {product.Name}
            </h2>
          </div>
          </Link>
        ))}
      </div>
           {/** Zalmi chappal setion end */}


             {/** Panjidari  chappal setion */}
      
      <div class="flex justify-start  p-4">
        <h2 className="text-3xl font-bold">Panjidari Chappals</h2>
      </div>
      <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-4  p-4 ">
        {products.slice(12,16).map((product,index) => (
                    <Link to={`/singleproduct/${product.id}`} key={product.id}>

              <div
            key={product.id}
            className=" bg-white h-96 mt-8   rounded-lg md:h-80 md:w-48 shadow hover:shadow-md transition cursor-pointer  lg:m-5" 
          >
            <img
              src={product.img}
              alt={product.Name}
              className="w-full h-64 md:h-52 object-cover rounded transition duration-700 ease-in-out hover:scale-90 transform"
            />
            <h2 className="mt-5 text-3xl md:text-lg font-semibold text-center">
              {product.Name}
            </h2>
          </div>
          </Link>
        ))}
      </div>
        {/** panjidari chappal setion end */}
    </div>
  );
}
