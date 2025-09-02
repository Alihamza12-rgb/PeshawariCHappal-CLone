import { Link } from "react-router-dom";

export default function Cart({ cartItems, handleRemoveFromCart, setCartItems }) {
  const increaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="grid justify-center">
          <p className="text-gray-600">Your cart is empty.</p>
        <Link to="/" className="font-bold font-serif text-amber-500 text-xl">Continue Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.img}
                  alt={item.Name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <p className="font-semibold">{item.Name}</p>
                  <p className="text-sm text-gray-600">
                    Price: Rs {item.price} x {item.quantity} ={" "}
                    <span className="font-bold">
                      Rs {item.price * item.quantity}
                    </span>
                  </p>

                  <div className="flex items-center space-x-2 mt-1">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="p-2 bg-amber-500 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="p-2 bg-amber-500 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleRemoveFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>

                <Link
                  to={`/checkout/${item.id}`}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Checkout
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
