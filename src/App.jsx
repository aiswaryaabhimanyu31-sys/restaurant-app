import { useState } from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-[#D2691E] text-white"
      }`}
    >
      <Navbar
  cartCount={cartItems.length}
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

<Menu
  cartItems={cartItems}
  setCartItems={setCartItems}
  darkMode={darkMode}
/>
    </div>
  );
}

export default App;
