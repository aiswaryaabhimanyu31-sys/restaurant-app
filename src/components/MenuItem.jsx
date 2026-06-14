function MenuItem({ item, setCartItems, darkMode }) {
  const addToCart = () => {
    setCartItems(prev => [...prev, item]);
  };

  return (
    <div
      className={`p-6 rounded-xl shadow-lg ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />

      <h3 className="text-2xl font-bold mb-2">
        {item.name}
      </h3>

      <p className="mb-4">
        Category: {item.category}
      </p>

      <button
        onClick={addToCart}
        className="bg-[#D2691E] text-white px-4 py-2 rounded hover:bg-orange-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default MenuItem;