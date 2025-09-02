import React from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import mainlogo from "../Assests/images/Mainlogo.webp";
import { useState } from "react";

export default function Header({ cart=[] }) {
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);
    const cartCount = cart.length;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="min-w-fit">
      {/** Info bar */}
      <div className="justify-between bg-neutral-200 w-full h-auto hidden sm:flex">
        <div className="px-2 py-1">
          <Link
            to={"/"}
            className="ml-8 font-semibold text-xs hover:text-yellow-600"
          >
            Blog
          </Link>
          <Link
            to={"/aboutUS"}
            className="m-5 font-semibold text-xs hover:text-yellow-600"
          >
            AboutUS
          </Link>
        </div>
        <div className="px-2 py-1 flex">
          <p className=" text-xs my-1">
            <i className="fa-solid fa-phone m-1"></i>+92-335-6675788
          </p>
          <Link
            to={"/contact"}
            className="mx-5 my-1 font-semibold text-xs hover:text-yellow-600"
          >
            CONTACT US
          </Link>
        </div>
      </div>
      {/** Info bar  end*/}
      {/** Navbar start*/}
      <div class="flex justify-between">
        <Link to={"/"}>
          <img src={mainlogo} alt="" className="w-32 h-auto mx-6 my-2"></img>
        </Link>
        <Link to={"/cart"}>
          <div className="bg-black  text-white mx-5 flex items-center rounded-3xl md:px-5 my-1 relative hover:bg-white hover:text-black hover:border-2 border-gray-500 md:w-32 w-24 md:h-9 h-7">
            <p className="mx-1  font-bold">RS:{totalPrice}</p>
            <i class="fa-solid fa-cart-shopping mx-1"></i>
            <span className=" absolute top-0 right-2 font-bold rounded-full ml-2">
              {cartCount}
            </span>
          </div>
        </Link>
      </div>
      {/** Navbar Content */}
      <div class="flex px-5 justify-between items-center bg-neutral-200  h-12">
        <div class="hidden md:flex justify-start md: ">
     <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-600 border-b-2 border-yellow-600 font-semibold"
                : "text-black hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 font-semibold text-xs lg:text-sm mx-6 py-1"
            }
          >
            Home
          </NavLink>
           <NavLink
            to="/p_chappal"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-600 border-b-2 border-yellow-600 font-semibold"
                : "text-black hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 font-semibold text-xs lg:text-sm  py-1 mx-5"
            }
          >
            Peshawari Chappal
          </NavLink>
      <NavLink
            to="/n_chappal"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-600 border-b-2 border-yellow-600 font-semibold"
                : "text-black hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 font-semibold text-xs lg:text-sm mx-6 py-1"
            }
          >
            Narozi Chappal
          </NavLink>
           <NavLink
            to="/customize_order"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-600 border-b-2 border-yellow-600 font-semibold"
                : "text-black hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 font-semibold text-xs lg:text-sm mx-6 py-1"
            }
          >
            Customize Order
          </NavLink>
          <NavLink
            to="/aboutus"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-600 border-b-2 border-yellow-600 font-semibold"
                : "text-gray-700 hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 font-semibold text-xs lg:text-sm mx-4 py-1"
            }
          >
            AboutUS
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-yellow-600 border-b-2 border-yellow-600 font-semibold"
                : "text-black hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 font-semibold text-xs lg:text-sm mx-6 py-1"
            }
          >
            Contact
          </NavLink>
        </div>
        <i
          className="fa-solid fa-bars md:hidden "
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        ></i>
        <div className="flex bg-none items-center w-40 justify-end md:px-5">
          <input
            type="search"
            placeholder="Search"
            className="bg-transparent p-1 w-24 focus:outline-none focus:ring-0 md:w-20 lg:w-40 "
          ></input>
          <i className="fa-solid fa-magnifying-glass cursor-pointer"></i>
        </div>
      </div>
      <div
        className={`lg:hidden w-full h-auto flex flex-col gap-3  bg-neutral-200 items-center font-semibold ${
          isMenuOpen ? "flex opacity-100" : "hidden opacity-0"
        }`}
      >
        <Link
          className="font-semibold text-xs lg:text-sm  px-3 hover:text-yellow-600  hover:border-b-2 hover:border-yellow-600 transition-colors duration-300 py-1 "
          to={"/"}
        >
          Home
        </Link>
        <Link
          className="font-semibold text-xs lg:text-sm  px-4 hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 transition-colors duration-300 py-1"
          to={"/p_chappal"}
        >
          Peshawari Chappal
        </Link>
        <Link
          className="font-semibold text-xs lg:text-sm px-4  hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 transition-colors duration-300 py-1 "
          to={"/n_chappal"}
        >
          Narozi Chappal
        </Link>
        <Link
          className="font-semibold text-xs lg:text-sm px-4  hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 transition-colors duration-300 py-1 "
          to={"/customize_order"}
        >
          Customize_order
        </Link>
        <Link
          className="font-semibold text-xs lg:text-sm px-4  hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 transition-colors duration-300 py-1 "
          to={"/aboutus"}
        >
          AboutUS
        </Link>
        <Link
          className="font-semibold text-xs lg:text-sm px-4  hover:text-yellow-600 hover:border-b-2 hover:border-yellow-600 transition-colors duration-300 py-1 "
          to={"/contact"}
        >
          ContactUs
        </Link>
      </div>
    </header>
  );
}
