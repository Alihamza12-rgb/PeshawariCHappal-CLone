import React from 'react'

import Footer from '../components/Footer'
import backgroundImg from "../Assests/images/product-background.jpg"

export default function ContactUs() {
  return (
    <>
  
    <div className='flex bg-black text-white justify-center items-center align-middle h-36'>
      <h2 className='text-3xl font-bold font-serif'>ContactUs</h2>
    </div>
    <div class="grid grid-rows-2 px-10 py-4 "style={{ backgroundImage: `url(${backgroundImg})` }}>
      <p className='text-xl font-semibold'>You want to say hi? or neeed help in customizing your order. Feel free to contact us on the following channels.</p>
       <ul >
            <li className=" cursor-pointer"><i class="fa-solid fa-address-book  text-yellow-500"></i> B19 Faisal Colony BRT Station, Peshawar, Pakistan</li>
            <li className="py-1 cursor-pointer"><i class="fa-solid fa-phone text-yellow-500"></i> +92 335-5575799</li>
            <li className="py-1 cursor-pointer"><i class="fa-solid fa-envelope text-yellow-500"></i>hello@peshawarichappals.store</li>
            <li className="py-1 cursor-pointer"></li>
          </ul>
    </div>
     <Footer></Footer>
    </>
  )
}
