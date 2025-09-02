import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 bg-neutral-200 py-5 justify-center">
        <div className="px-10">
          <h4 className="py-4 font-bold text-2xl font-mono">AboutUS</h4>
          <p className="">
            Peshawari Chappal is a symbol of stature and attire. This exclusive
            footwear is made from best quality leather and are a treat to your
            feet. Handmade in Charsadda by expert artisan.
          </p>
        </div>
        <div className="px-10">
          <h4 className="py-4 font-bold text-2xl font-mono">Quick Links</h4>
          <ul >
            <li className="py-1 cursor-pointer">Our story</li>
            <li className="py-1 cursor-pointer">Shipping and Exchange Policy</li>
            <li className="py-1 cursor-pointer">Privacy Policy</li>
        
            <Link to={"/contact"}> <li className="py-1 cursor-pointer">ContactUs</li></Link>
          </ul>
        </div>
        <div className="px-10">
          <h4 className="py-4 font-bold text-2xl font-mono">Contact Details</h4>
          <ul >
            <li className="py-1 cursor-pointer"><i class="fa-solid fa-address-book"></i> B19 Faisal Colony BRT Station, Peshawar, Pakistan</li>
            <li className="py-1 cursor-pointer"><i class="fa-solid fa-phone"></i> +92 335-5575799</li>
            <li className="py-1 cursor-pointer"><i class="fa-solid fa-envelope"></i>hello@peshawarichappals.store</li>
            <li className="py-1 cursor-pointer"></li>
          </ul>
        </div>
      </div>
      <div className="flex justify-center items-center bg-cyan-950 p-5">
        <p className="text-white">© 2025 Peshawari Chappals. All rights reserved.</p>
      </div>
    </>
  );
}