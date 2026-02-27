import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductSection from './components/ProductSection';
import CartDrawer from './components/CartDrawer';
import './styles/global.css';
import productsData from './data/products.json';


function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    setProducts(productsData.Products || []);
  }, []);

  useEffect(() => {
    const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    setCartCount(count);
  }, [cart]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, qty: (item.qty || 1) + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    // Бүтээгдэхүүн нэмэхэд сагсыг нээх
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev =>
      prev.map(item =>
        item.id === productId
          ? { ...item, qty: Math.max(1, (item.qty || 1) + delta) }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const newProducts = products.filter(p => p.new === 'NEW');
  const saleProducts = products.filter(p => p.new === '20% OFF');
  const accessories = products.filter(p => p.category === 'accessory');

  return (
    <div className="App">
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        onUserClick={() => console.log('User clicked')}
        products={products}
      />
      
      <HeroSection />
      
      <ProductSection
        title="Шинэ бүтээгдэхүүн"
        products={newProducts}
        onAddToCart={addToCart}
      />
      
      <ProductSection
        title="Санал болгох бүтээгдэхүүн"
        products={saleProducts}
        onAddToCart={addToCart}
      />
      
      <ProductSection
        title="Нэмэлт хэрэгсэл"
        products={accessories}
        onAddToCart={addToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />
    </div>
  );
}

export default App;