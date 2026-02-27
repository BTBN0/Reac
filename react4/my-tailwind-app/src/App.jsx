import { useState } from "react";
import ProductList from "./components/ProductList";
import CartDrawer from "./components/CartDrawer";

const products = [
  { id: 1, name: "Macbook Pro", price: 8999000, category: "laptop" },
  { id: 2, name: "iPhone 17", price: 3999000, category: "phone" },
  { id: 3, name: "Airpods", price: 999000, category: "accessory" },
  { id: 4, name: "Dell XPS", price: 7999000, category: "laptop" },
];

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("all");
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-red-100 p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">My Store</h1>
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={() => setCartOpen(true)}
        >
          Cart ({cart.length})
        </button>
      </header>

      {/* Category Filter */}
      <div className="mb-4 space-x-2">
        {["all", "laptop", "phone", "accessory"].map((cat) => (
          <button
            key={cat}
            className={`px-3 py-1 rounded ${category === cat ? "bg-blue-500 text-white" : "bg-gray-200"
              }`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ProductList products={filteredProducts} addToCart={addToCart} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        totalPrice={totalPrice}
      />
    </div>
  );
}

export default App;
