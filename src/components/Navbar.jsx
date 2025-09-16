import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        E-Shop
      </Link>
      <ul className="flex gap-6 text-gray-700 font-medium">
        <li><Link to="/" className="hover:text-blue-500">Home</Link></li>
        <li><Link to="/cart" className="hover:text-blue-500">Cart</Link></li>
      </ul>
      <Link to="/cart" className="relative bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
        Cart
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}

export default Navbar;
