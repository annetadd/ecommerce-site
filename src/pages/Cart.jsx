import { useState } from "react";

function Cart({ cart, removeFromCart }) {
  const [checkedOut, setCheckedOut] = useState(false);
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = () => {
    setCheckedOut(true);
  };

  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-gray-800 mb-10">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600 text-lg text-center">
          {checkedOut
            ? "✅ Order placed successfully! Thank you for shopping with us."
            : "Your cart is empty. Start shopping now!"}
        </p>
      ) : (
        <div className="space-y-6">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="flex items-center gap-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg border"
                />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-blue-600 font-bold text-lg">${item.price}</p>
                </div>
              </div>
              <button
                onClick={() => removeFromCart(index)}
                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total Summary */}
          <div className="bg-gray-100 p-6 rounded-xl shadow flex justify-between items-center mt-8">
            <h3 className="text-2xl font-bold text-gray-800">Total</h3>
            <p className="text-2xl font-extrabold text-blue-600">${total.toFixed(2)}</p>
          </div>

          <button
            onClick={handleCheckout}
            className="mt-6 w-full bg-green-600 text-white py-3 text-lg rounded-lg hover:bg-green-700 transition"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
