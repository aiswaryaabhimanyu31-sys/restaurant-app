import { useState } from "react";
import MenuItem from "./MenuItem";

const menuItems = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Mains",
    image: "https://i.pinimg.com/736x/1d/bd/c9/1dbdc9f627bdab27caf306ef8fd285c0.jpg"
  },
  {
    id: 2,
    name: "Naan Butter Chicken",
    category: "Mains",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
  },
  {
    id: 3,
    name: "Pazhampori Beef",
    category: "Starters",
    image: "https://i.pinimg.com/1200x/2f/92/02/2f92026a21bb6654d7777e8c6a745c9d.jpg"
  },
  {
    id: 4,
    name: "Sadhya",
    category: "Desserts",
    image: "https://i.pinimg.com/1200x/8c/ae/f4/8caef41005831ba6abeb001beaf12205.jpg"
  },
  {
    id: 5,
    name: "Al Faham",
    category: "Mains",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd"
  },
  {
    id: 6,
    name: "Beef Fry",
    category: "Starters",
    image: "https://i.pinimg.com/736x/37/b1/eb/37b1eb36d65b3eb5518787c4123e8bae.jpg"
  },
  {
    id: 7,
    name: "Falooda",
    category: "Desserts",
    image: "https://i.pinimg.com/736x/f4/4b/7f/f44b7f5e74f7ee94b3ced4bb04a4f708.jpg"
  },
  {
    id: 8,
    name: "Porotta & Beef",
    category: "Mains",
    image: "https://i.pinimg.com/736x/7a/87/8e/7a878e20e8f04cc05b45244817b4ac87.jpg"
  }
];

function Menu({ cartItems, setCartItems, darkMode }) {
  const [filter, setFilter] = useState("All");

  const filteredItems =
    filter === "All"
      ? menuItems
      : menuItems.filter(
          item => item.category === filter
        );

  return (
    <div className="p-8">

      <h2 className="text-4xl font-bold text-center mb-8">
        Our Special Menu
      </h2>

      <div className="flex justify-center gap-3 mb-8 flex-wrap">

        <button
          onClick={() => setFilter("All")}
          className="bg-white text-[#D2691E] px-4 py-2 rounded"
        >
          All
        </button>

        <button
          onClick={() => setFilter("Starters")}
          className="bg-white text-[#D2691E] px-4 py-2 rounded"
        >
          Starters
        </button>

        <button
          onClick={() => setFilter("Mains")}
          className="bg-white text-[#D2691E] px-4 py-2 rounded"
        >
          Mains
        </button>

        <button
          onClick={() => setFilter("Desserts")}
          className="bg-white text-[#D2691E] px-4 py-2 rounded"
        >
          Desserts
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredItems.map(item => (
          <MenuItem
            key={item.id}
            item={item}
            setCartItems={setCartItems}
            darkMode={darkMode}
          />
        ))}

      </div>

      <div className="mt-10 bg-white text-black p-6 rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-4">
          Cart Items
        </h2>

        {cartItems.length === 0 ? (
          <p>No items added to cart.</p>
        ) : (
          <ul className="space-y-2">
            {cartItems.map((food, index) => (
              <li key={index}>
                • {food.name}
              </li>
            ))}
          </ul>
        )}

      </div>

    </div>
  );
}

export default Menu;