import React from "react";
import { Link } from "react-router-dom";
import heroImg1 from "../Assests/images/hero-img1.webp"
import heroImg2 from "../Assests/images/hero-img2.webp"

export default function Herosection() {
  return (
    <div style={{ backgroundColor: "#d2b296" }} className="p-5  relative md:grid  md:grid-cols-2 gap-3">
      <div class="md:mx-8  my-10 w-auto">
        <h1 className="font-bold text-4xl font-serif">Premium Peshawari</h1>
        <h1 className="font-bold text-4xl font-serif my-2">Chappal</h1>
        <p className="font-semibold  text-sm my-5">
          Peshawari Chappal is traditional footwear of Pakistan, worn especially
          by Pashtuns in the Khyber Pakhtunkhwa region. The shoe takes its name
          from the city of Peshawar, where it originates from. While chappal is
          the word for flip-flops or sandals in Urdu.
        </p>
        <div class="flex flex-col text-sm">
          <Link
            to={"/p_chappal"}
            className="font-semibold my-1 hover:text-gray-700"
          >
            {" "}
            <i class="fa-solid fa-arrow-right"></i> Peshawari Chappal
          </Link>

          <Link
            to={"/n_chappal"}
            className="font-semibold my-1 hover:text-gray-700"
          >
            {" "}
            <i class="fa-solid fa-arrow-right"></i> Narozi Chappal
          </Link>
          <Link
            to={"/n_chappal"}
            className="font-semibold my-1 hover:text-gray-700"
          >
            {" "}
            <i class="fa-solid fa-arrow-right"></i> Zalmi Chappal
          </Link>
          <Link
            to={"/p_chappal"}
            className="font-semibold my-1 hover:text-gray-700"
          >
            {" "}
            <i class="fa-solid fa-arrow-right"></i> Panjadar Chappal
          </Link>
        </div>
        <Link to={'/n_chappal'}>
          <button className="my-3 bg-neutral-700 text-sm text-white rounded-full p-2 hover:bg-black">
            Shop Now <i class="fa-solid fa-arrow-right"></i>
          </button>
        </Link>
      </div>
        <div className=" md:relative flex flex-row"></div>
        <img src={heroImg1} alt="" className="border-2 border-white w-52 h-52 md:w-48 md:h-48 m-auto my-4 md:absolute md:right-24  md:top-14  "></img>
        <img src={heroImg2} alt="" className=" border-2 border-white w-52 h-52 m-auto  md:absolute md:top-56 md:right-48  "></img>
    </div>
  );
}
