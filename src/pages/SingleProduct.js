import React from "react";
import { useParams, Link } from "react-router-dom";

import Footer from "../components/Footer";

export default function SingleProduct({ products, handleAddToCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <div className="text-center text-red-500 mt-10">
        Product not found.
        <br />
        <Link to="/" className="text-blue-500 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid md:grid-cols-2 justify-center  bg-stone-200 p-5">
        <div>
          <img
            src={product.img}
            alt={product.Name}
            className="w-96 h-96 rounded-lg mx-auto mb-4"
          />
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold">{product.Name}</h1>
          <h1 className="text-2xl text-amber-500 font-serif font-bold my-5 border-b-2 border-amber-500 w-24">
            Rs{product.price}
          </h1>
          <p className="text-sm ">
            Indulge in the charm of tradition with our Handmade Signature Black
            Peshawari Chappal. Meticulously crafted by skilled artisans, these
            sandals epitomize elegance and sophistication. From their sleek
            design to superior comfort, every detail reflects a legacy of
            craftsmanship that transcends borders. Elevate your style with these
            versatile chappals, perfect for any occasion. Experience the essence
            of heritage and luxury with Handmade Signature Black Peshawari
            Chappal.
          </p>
          <p className="my-4">
            {" "}
            <b>SKU :</b> PC-CL-02
          </p>
          <Link
            className="text-white bg-black p-2 hover:text-white hover:bg-amber-400 text-sm "
            to={"/customize_Order"}
          >
            {" "}
            Custom Style & size order
          </Link>
          <br />
          <Link to={`/checkout/${product.id}`} key={product.id}>
            {" "}
            <button className="p-2 my-5 font-serif font-semibold px-5 text-white bg-amber-500  hover:bg-black">
              Buy Now
            </button>
          </Link>
          <button
            onClick={() => handleAddToCart(product)}
            className="p-2 my-5 font-serif font-semibold px-5 text-white bg-amber-500 mx-2  hover:bg-black"
          >
            {" "}
            Add to Cart
          </button>
        </div>
      </div>


      <Footer />
    </>
  );
}
