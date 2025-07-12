import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialCartData = [
  {
    id: 1,
    name: "Paracetamol",
    price: 50,
    quantity: 1,
  },
  {
    id: 2,
    name: "Ibuprofen",
    price: 80,
    quantity: 2,
  },
];

const CartPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(initialCartData);

  // ✅ Quantity increment
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // ✅ Quantity decrement
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ✅ Remove individual item
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // ✅ Clear entire cart
  const clearCart = () => {
    setCart([]);
  };

  // ✅ Go to checkout
  const handleCheckout = () => {
    navigate("/checkout");
  };

  // ✅ Calculate total
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-green-700 mb-6">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">No items in the cart.</p>
      ) : (
        <>
          <table className="min-w-full border border-gray-300 mb-6">
            <thead className="bg-green-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2">Name</th>
                <th className="border border-gray-300 px-4 py-2">Price</th>
                <th className="border border-gray-300 px-4 py-2">Quantity</th>
                <th className="border border-gray-300 px-4 py-2">Total</th>
                <th className="border border-gray-300 px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="hover:bg-green-50">
                  <td className="border px-4 py-2">{item.name}</td>
                  <td className="border px-4 py-2">৳{item.price}</td>
                  <td className="border px-4 py-2 flex gap-2 items-center justify-center">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="px-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increaseQty(item.id)}
                      className="px-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                      +
                    </button>
                  </td>
                  <td className="border px-4 py-2">৳{item.price * item.quantity}</td>
                  <td className="border px-4 py-2">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-between items-center">
            <div>
              <button
                onClick={clearCart}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
              >
                Clear All
              </button>
            </div>
            <div className="text-lg font-semibold text-green-800">
              Total: ৳{total}
            </div>
          </div>

          <div className="mt-6 text-right">
            <button
              onClick={handleCheckout}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
