import React from "react";
import Footer from "../components/Footer";
import backgroundImg from "../Assests/images/product-background.jpg";

export default function AboutUS() {
  return (
    <>
   
      <div
        className="grid   py-10"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      >
        <div class="mx-6 mb-10">
          <h1 className="text-4xl font-serif font-extrabold mb-10">About US</h1>
          <h2 className="mb-4 font-semibold text-xl">
            What is Peshawari Chappals?
          </h2>
          <p>
            Peshawari Chappals embodies the spirit of Peshawar’s traditional
            footwear, rooted in the cultural heritage of the region. We are
            located in Peshawar; a city that links Pakistan to Afghanistan and
            has emerged as an important regional city in Pakistan and remains a
            focal point for Pakhtun culture.
          </p>
        </div>
        <div class="mx-6 mb-10  ">
          <h2 className="mb-4 font-semibold text-xl">What is our specialty?</h2>
          <p>
            At Peshawari Chappals, our specialty lies in crafting
            premium-quality Peshawari Chappals, renowned for their timeless
            style and superior craftsmanship. Our mission is to offer a diverse
            range of designs suitable for various occasions, ensuring that you
            exude the authentic charm of Peshawari footwear.
          </p>
        </div>
        <div class="mx-6 mb-10 ">
          <h2 className=" mb-4 font-semibold text-xl">Our Collection:</h2>
          <p>
            Our collection showcases a wide variety of Peshawari Chappals, each
            meticulously handcrafted to perfection. We take pride in our
            attention to detail, ensuring that every pair reflects the rich
            heritage of Peshawar.
          </p>
        </div>
        <div class="mx-6 mb-10 ">
          <h2 className=" mb-4 font-semibold text-xl">Quality Assurance:</h2>
          <p>
            With a sole focus on Peshawari Chappals, we are dedicated to
            providing footwear of the finest quality at affordable prices. Our
            online platform offers a seamless shopping experience, allowing you
            to explore our curated collection from the comfort of your home.
          </p>
        </div>
        <div class="mx-6 mb-10">
          <h2 className=" mb-4 font-semibold text-xl">Join Us:</h2>
          <p>
            At Peshawari Chappals, we are passionate about preserving the legacy
            of Peshawar’s iconic footwear and sharing its timeless appeal with
            the world. Join us in celebrating the craftsmanship and tradition of
            Peshawari Chappals. For inquiries and orders, please contact us at
            hello[at]peshawarichappals.com. Experience the elegance and comfort
            of authentic Peshawari Chappals with us.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
