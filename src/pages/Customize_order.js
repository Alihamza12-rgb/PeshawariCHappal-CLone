import React from "react";

import Footer from "../components/Footer";
import backgroundImg from "../Assests/images/product-background.jpg";
import footImg from "../Assests/images/Peshawari-Chappal-Size.webp";

export default function Customize_order() {
 
  return (
    <>
     
      <div className="bg-amber-500 grid justify-center items-center p-10">
        <div className="">
          <h1 className="text-4xl font-bold text-white my-5 font-serif  flex justify-center">
            Customize Peshawari Chappal Order
          </h1>
          <p className="text-lg text-white flex justify-center">
            If you are unable to find exact size or any style in our catalog,
            please fill the form below to get customize order.
          </p>
        </div>
      </div>
      <div
        style={{ backgroundImage: `url(${backgroundImg})` }}
        className="grid grid-cols-1 md:grid-cols-2"
      >
        <div className="flex justify-center py-10">
          <img src={footImg} alt="" className="w-72"></img>
        </div>
        <div className=" py-10 grid md:mx-0 mx-10">
          <h5 className="font-bold text-lg  mb-4 font-serif ">
            Customize Order Details
          </h5>
          <form action="">
            <input
              type="text"
              placeholder="Name"
              className="p-2 w-80 border-4 border-amber-500"
            ></input>
            <input
              type="email"
              placeholder="Email"
              className="p-2 w-80 border-4 border-amber-500 my-4"
            ></input>
            <input
              type="tel"
              placeholder="Contact"
              className="p-2 w-80 border-4 border-amber-500"
            ></input>
            <div>
              <input
                type="number"
                className="p-2 w-32 md:w-36 border-4 border-amber-500 my-4 "
                placeholder="Width (Inches)"
              ></input>
              <input
                type="number"
                className="p-2 w-32 md:w-36 border-4 border-amber-500 my-4 mx-8 "
                placeholder="Lenth (Inches)"
              ></input>
            </div>
            <input type="file" className="text-lg"></input>
            <button
              type="submit"
              className="w-80 p-2 text-white font-semibold  bg-black my-4 hover:bg-amber-500 hover:text-white"
            >
              {" "}
              Request Now
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
