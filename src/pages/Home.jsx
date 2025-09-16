function Home({ addToCart }) {
  const products = [
    { id: 1, name: "Wireless Headphones", price: 120, image: "https://via.placeholder.com/400x400?text=Headphones" },
    { id: 2, name: "Smart Watch", price: 180, image: "https://via.placeholder.com/400x400?text=Smart+Watch" },
    { id: 3, name: "Gaming Mouse", price: 60, image: "https://via.placeholder.com/400x400?text=Mouse" },
    { id: 4, name: "Laptop Stand", price: 45, image: "https://via.placeholder.com/400x400?text=Laptop+Stand" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-24 px-6">
        <h1 className="text-5xl font-extrabold mb-6">Discover Premium Products</h1>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Shop the latest tech, accessories, and gadgets at unbeatable prices. Upgrade your lifestyle today.
        </p>
        <button className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg shadow hover:bg-gray-200 transition">
          Shop Now
        </button>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
                <p className="text-blue-600 font-bold text-xl mt-2">${product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition w-full"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
