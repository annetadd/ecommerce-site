import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    alert("✅ Order placed successfully!");
    // Later, you can clear the cart or send data to a backend
  };

  if (cart.length === 0) {
    return <p className="p-6">Your cart is empty. Add some items first!</p>;
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <ul className="space-y-2 mb-4">
        {cart.map((item) => (
          <li key={item.id} className="flex justify-between border-b pb-2">
            <span>
              {item.name} (x{item.quantity})
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-semibold mb-4">
        Total: ${total.toFixed(2)}
      </h3>

      <button
        onClick={handlePlaceOrder}
        className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;