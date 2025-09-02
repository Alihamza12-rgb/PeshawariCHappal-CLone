import React from 'react'
import backgroundImg from "../Assests/images/product-background.jpg";

export default function InfoSection() {
  return (
    <div>
      <div style={{ backgroundImage: `url(${backgroundImg})` }}>
        <div className="grid justify-start px-10 ">
          <h3 className="text-3xl font-bold font-serif">
            Premium Peshawari Chappal
          </h3>
          <p className="py-4 text-neutral-500">
            The Peshawari Chappal is known to be a great addition for any
            occasion. These high-quality handmade shoes have an elegant and
            stylish black colorway that will match most outfits in your closet!
            With its modern finish, this bespoke footwear offers exceptional
            cushioning with insoles which make them extra comfortable.
          </p>
          <p className="py-2 text-neutral-500">
            This Collection of Shoes Offers a Modern Style With Cushioning
            Peshawari Chappal design offers stylish black footwear that is sure
            to make you look your best. These high-quality handmade shoes have
            an elegant, modern finish and provide exceptional comfort with their
            rubber soles for added sustainability during use on any occasion!
            Get these bespoke chappals now in order not want them once they’re
            gone.”
          </p>
          <p className="py-2 text-neutral-500 ">
            The Peshawari Chappal is a perfect fit for those who want to
            showcase their sense of style. “With these high-quality handmade
            shoes, you can flaunt your stylish black chappals in any occasion
            and they’re made with noise absorption insoles which will provide
            extra comfort when wearing them all day long!” This bespoke footwear
            adds some exceptional craftsmanship that makes it one extraordinary
            accessory out there.
          </p>

          <ul className="py-2 text-neutral-500">
            <p className="text-neutral-500 font-bold py-2">
              {" "}
              These exclusive footwear is made from best quality leather and are
              a treat to your feet.{" "}
            </p>
            <li>1) Premium high quality genuine leather</li>
            <li>2) Insole padding for maximum comfort</li>
            <li>3) Best quality finishing with a modern touch by Zirkers</li>
            <li>4) Handmade in Charsadda by expert artisan</li>
            <li>5) Exclusive packaging and dust bag</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
