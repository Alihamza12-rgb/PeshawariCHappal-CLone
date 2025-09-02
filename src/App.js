import "./App.css";
import "./index.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import Contact from "./pages/ContactUs";
import NChappal from "./pages/N_Chappal";
import PChappal from "./pages/P_Chappal";
import CustomizeOrder from "./pages/Customize_order";
import Header from "./components/Header";
import AboutUS from "./pages/AboutUS";
import Herosection from "./components/Herosection";
import Products from "./components/Products";
import SingleProduct from "./pages/SingleProduct";
import Footer from "./components/Footer";
import InfoSection from "./components/InfoSection";
import CheckOut from "./pages/CheckOut";
import Cart from "./pages/Cart";

function App() {
  try {
    const [cartItems, setCartItems] = useState([]);
    const products = [
      {
        id: 1,
        Name: "Zardari Peshawari Chappal",
        img: require("./Assests/images/product-1.webp"),
        price: 3999,
      },
      {
        id: 2,
        Name: "Zalami Peshawari Chappal",
        img: require("./Assests/images/product-2.webp"),
        price: 2999,
      },
      {
        id: 3,
        Name: "Textured Fabric",
        img: require("./Assests/images/product-3.webp"),
        price: 3999,
      },
      {
        id: 4,
        Name: "Rounded Peshawari Chappals",
        img: require("./Assests/images/product-4.webp"),
        price: 6999,
      },
      {
        id: 5,
        Name: "Zardari Peshawari Chappal Light Brown Color",
        img: require("./Assests/images/product-7.webp"),
        price: 4999,
      },
      {
        id: 6,
        Name: "Double Shade Zalmi Peshawari Chappal",
        img: require("./Assests/images/product-5.webp"),
        price: 5999,
      },
      {
        id: 7,
        Name: "Men Peshawari Chappals",
        img: require("./Assests/images/product-8.webp"),
        price: 999,
      },
      {
        id: 8,
        Name: "Buy Premium Kaaptan Chappals-Black",
        img: require("./Assests/images/product-6.webp"),
        price: 3999,
      },
      {
        id: 9,
        Name: "Zardari Peshawari Chappal Light Brown Color",
        img: require("./Assests/images/product-9.webp"),
        price: 5599,
      },
      {
        id: 10,
        Name: "Double Shade Zalmi Peshawari Chappal",
        img: require("./Assests/images/product-10.webp"),
        price: 3599,
      },
      {
        id: 11,
        Name: "Men Peshawari Chappals",
        img: require("./Assests/images/product-11.webp"),
        price: 1599,
      },
      {
        id: 12,
        Name: "Buy Premium Kaaptan Chappals-Black",
        img: require("./Assests/images/product-12.webp"),
        price: 2599,
      },
      {
        id: 13,
        Name: "Zardari Peshawari Chappal Light Brown Color",
        img: require("./Assests/images/product-13.webp"),
        price: 6599,
      },
      {
        id: 14,
        Name: "Double Shade Zalmi Peshawari Chappal",
        img: require("./Assests/images/product-14.webp"),
        price: 4999,
      },
      {
        id: 15,
        Name: "Men Peshawari Chappals",
        img: require("./Assests/images/product-12.webp"),
        price: 3999,
      },
      {
        id: 16,
        Name: "Buy Premium Kaaptan Chappals-Black",
        img: require("./Assests/images/product-15.webp"),
        price: 1999,
      },
    ];

    const handleAddToCart = (product) => {
  const existingItem = cartItems.find((item) => item.id === product.id);

  if (existingItem) {
    setCartItems(
      cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCartItems([...cartItems, { ...product, quantity: 1 }]);
  }
};

    const handleRemoveFromCart = (id) => {
      setCartItems(cartItems.filter((item) => item.id !== id));
    };

    return (
      <>
        <Router>
          <Header cart={cartItems} />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Herosection />
                  <Products products={products} />
                  <InfoSection />
                  <Footer />
                </>
              }
            />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/p_Chappal"
              element={<PChappal products={products} />}
            />
            <Route
              path="/n_Chappal"
              element={<NChappal products={products} />}
            />
            <Route path="/customize_Order" element={<CustomizeOrder />} />
            <Route path="/aboutUs" element={<AboutUS />} />
            <Route
              path="/singleproduct/:id"
              element={
                <SingleProduct
                  products={products}
                  handleAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/checkout/:id"
              element={<CheckOut products={products}
                            cartItems={cartItems}
                  setCartItems={setCartItems} />}
            />
            <Route
              path="/cart"
              element={
                <Cart
                  cartItems={cartItems}
                  handleRemoveFromCart={handleRemoveFromCart}
                  setCartItems={setCartItems}
                
                />
              }
            />
          </Routes>
        </Router>

        <a
          href="https://wa.me/923355575799"
          className="fixed bottom-4 right-4 bg-green-500 hover:bg-green-600 text-white p-3 text-xs rounded-full flex shadow-lg z-50"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fa-brands fa-whatsapp text-sm"></i>
          Whatsapp
        </a>
      </>
    );
  } catch (error) {
    console.error("Critical error in App:", error);
    return (
      <div className="p-4 text-red-600">Something went wrong in the app.</div>
    );
  }
}

export default App;
