import React from "react";
import { useParams, Link } from "react-router-dom";
import backgroundImg from "../Assests/images/product-background.jpg";
import Footer from "../components/Footer";

export default function CheckOut({ cartItems, products, setCartItems }) {
  const { id } = useParams();

  const product = products.find((p) => p.id.toString() === id);
  const cartItem = cartItems.find((item) => item.id.toString() === id);

  const increaseQty = (id) => {
    const existingItem = cartItems.find((item) => item.id === id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
    
      const productToAdd = products.find((p) => p.id === id);
      if (productToAdd) {
        setCartItems([...cartItems, { ...productToAdd, quantity: 1 }]);
      }
    }
  };

  const decreaseQty = (id) => {
    const existingItem = cartItems.find((item) => item.id === id);

    if (existingItem) {
      if ((existingItem.quantity || 1) > 1) {
       
        setCartItems(
          cartItems.map((item) =>
            item.id === id
              ? { ...item, quantity: (item.quantity || 1) - 1 }
              : item
          )
        );
      } else {

        setCartItems(cartItems.filter((item) => item.id !== id));
      }
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    alert("Your order is being processed. We will contact you shortly.");
  };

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
      <div
        className="grid grid-cols-1 md:grid-cols-2 p-10"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      >
        {/* Billing Form */}
        <div className="w-fit">
          <h6 className="mx-1 font-serif font-semibold my-2">Billing Details</h6>
          <form onSubmit={handleClick}>
            <p className="mx-1 font-serif my-2 text-sm">First/Last Name</p>
            <input
              required
              type="text"
              placeholder="First Name"
              className="border border-gray-300 mx-1 h-fit p-2 w-fit"
            />
            <input
              required
              type="text"
              placeholder="Last Name"
              className="border border-gray-300 mx-1 h-fit p-2 w-fit"
            />
            <p className="mx-1 font-serif mt-2 text-sm">Country/Region</p>
            <select
              name="country"
              required
              className="border border-gray-300 p-2 rounded w-fit md:w-80 h-fit my-2 mx-1"
            >
              <option value="">Select Country</option>
              <option value="PK">Pakistan</option>
              <option value="IN">India</option>
              <option value="US">United States</option>
              <option value="UK">United Kingdom</option>
              <option value="CN">China</option>
            </select>
            <p className="mx-1 font-serif mt-2 text-sm">Street/Address</p>
            <input
              type="text"
              required
              placeholder="House no and Street Name"
              className="border border-gray-300 p-2 rounded w-fit md:w-80 h-fit my-2 mx-1"
            />
            <p className="mx-1 font-serif mt-2 text-sm">Email</p>
            <input
              type="email"
              required
              placeholder="Email"
              className="border border-gray-300 p-2 rounded w-fit md:w-80 h-fit my-2 mx-1"
            />
            <p className="mx-1 font-serif mt-2 text-sm">Phone Number</p>
            <input
              type="tel"
              required
              placeholder="Phone Number"
              className="border border-gray-300 p-2 rounded w-fit md:w-80 h-fit my-2 mx-1"
            />
            <p className="mx-1 font-serif mt-2 text-sm">Postal Code</p>
            <input
              type="number"
              required
              placeholder="Postal Code"
              className="border block border-gray-300 p-2 rounded w-fit md:w-80 h-fit my-2 mx-1"
            />
            <p className="mx-1 font-serif mt-2 text-sm">Size</p>
            <input
              type="number"
              required
              placeholder="Size"
              className="border block border-gray-300 p-2 rounded w-fit md:w-80 h-fit my-2 mx-1"
            />
            <button
              type="submit"
              className="bg-amber-500 p-2 px-5 rounded-lg mx-1 text-white"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Product Info */}
        <div>
          <h6 className="md:mx-14 font-serif font-semibold md:my-2 my-6  text-2xl">
            Product Information
          </h6>
          <img
            className="w-72 h-72 my-1 mt-10 md:mx-14"
            src={product.img}
            alt={product.Name}
          />
          <h6 className="md:mx-14 font-serif font-semibold my-5 text-xl">
            {product.Name}
          </h6>
          <h6 className="md:mx-14 font-serif font-semibold my-2 text-2xl text-amber-500">
            RS.{product.price}
          </h6>

         
          <div className="flex items-center space-x-2 mt-1 md:mx-14">
            <h6 className="font-bold font-serif text-xl">Quantity</h6>
            <button
              onClick={() => decreaseQty(product.id)}
              className="p-2 bg-amber-500 rounded text-white font-bold"
            >
              -
            </button>
            <span className="text-lg">{cartItem?.quantity || 0}</span>
            <button
              onClick={() => increaseQty(product.id)}
              className="p-2 bg-amber-500 rounded text-white font-bold"
            >
              +
            </button>
          </div>

    
          <div className="flex md:mx-14 my-5">
            <h6 className="font-bold font-serif text-xl">Total Amount:</h6>
            <span className="font-bold text-xl text-amber-500 mx-4">
              Rs {(cartItem?.price || 0) * (cartItem?.quantity || 0)}
            </span>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
