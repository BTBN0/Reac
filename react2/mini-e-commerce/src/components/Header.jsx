import { useState, useEffect } from 'react';
import { ShoppingCart, User, Search } from 'lucide-react';
import '../styles/Header.css';

export default function Header({ cartCount, onCartClick, onUserClick, products }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [searchQuery, products]);

  const handleCartClick = () => {
    console.log('Cart icon clicked!'); // Debug
    onCartClick();
  };

  return (
    <header className="menu">
      <div className="menus">
        <div className="logo">
          <h2>APPLE STORE</h2>
        </div>
        
        <nav className="text">
          <a href="#home" className="menu-link">Нүүр</a>
          <a href="#products" className="menu-link">Бүтээгдэхүүн</a>
          <a href="#services" className="menu-link">Үйлчилгээ</a>
          <a href="#contact" className="menu-link">Холбоо барих</a>
        </nav>

        <div className="Icon">
          <div className="icon">
            <div className="input-wrapper">
              <button className="icon1">
                <Search size={20} />
              </button>
              <input
                type="text"
                className="input"
                placeholder="Хайх..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery && setShowResults(true)}
              />
              {showResults && searchResults.length > 0 && (
                <div className="search-dropdown show">
                  <div className="search-results-container">
                    {searchResults.map(product => (
                      <div key={product.id} className="search-result-item">
                        <img src={product.image} alt={product.name} />
                        <div className="search-result-item-info">
                          <div className="search-result-item-name">{product.name}</div>
                          <div className="search-result-item-price">{product.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div 
            className="cart-icon-wrapper" 
            onClick={handleCartClick}
            style={{ cursor: 'pointer' }}
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
          
          <User 
            size={20} 
            onClick={onUserClick} 
            style={{ cursor: 'pointer' }} 
          />
        </div>
      </div>
    </header>
  );
}