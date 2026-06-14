function Navbar({ cartCount, darkMode, setDarkMode }) {
  return (
    <nav className="bg-white text-[#D2691E] p-4 flex justify-between items-center shadow-lg">

      <h1 className="text-2xl font-bold">
        Coco and Curry Restaurant
      </h1>

      <div className="flex items-center gap-4">

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-[#D2691E] text-white px-4 py-2 rounded"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <div className="bg-[#D2691E] text-white px-3 py-1 rounded-full">
          Cart: {cartCount}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;