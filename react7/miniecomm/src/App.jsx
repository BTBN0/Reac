// ========== src/App.jsx ==========
import { useState, useEffect, useRef } from 'react'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import Counter from './components/Counter'
import './App.css'

function App() {
  const initialProducts = [
    { id: 1, name: "Laptop", price: 2500000 },
    { id: 2, name: "Phone", price: 1500000 },
    { id: 3, name: "Headphone", price: 250000 }
  ];

  const [products] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  
  const searchInputRef = useRef(null);
  const addCountRef = useRef(0);

  // Auto focus search input
  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  // Calculate total price
  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalPrice(total);
  }, [cart]);

  const addToCart = (product) => {
    addCountRef.current++;
    console.log(`Add to Cart дарсан тоо: ${addCountRef.current}`);

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const handleSearch = (e) => {
    const searchValue = e.target.value.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchValue)
    );
    setFilteredProducts(filtered);
  };

  const clearCart = () => {
    setCart([]);
    setTotalPrice(0);
  };

  return (
    <div className="App">
      <h1>🛒 Mini E-Commerce</h1>

      <SearchBar 
        searchInputRef={searchInputRef}
        onSearch={handleSearch}
      />

      <ProductList 
        products={filteredProducts}
        onAddToCart={addToCart}
      />

      <Cart 
        cart={cart}
        totalPrice={totalPrice}
        onClearCart={clearCart}
      />

      <Counter count={addCountRef.current} />
    </div>
  );
}

export default App;