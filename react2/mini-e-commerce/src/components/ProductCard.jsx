import { ShoppingCart } from 'lucide-react';
import '../styles/ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      {product.new && <span className="product-new">{product.new}</span>}
      
      <img 
        src={product.image} 
        alt={product.name}
        className="product-image"
      />
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-details">
          <div className="product-price-container">
            <p className="product-price">{product.price}</p>
          </div>
          
          <button 
            className="product-icon"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}