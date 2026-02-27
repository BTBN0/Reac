import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import '../styles/CartDrawer.css';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem }) {
  const cartTotal = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace(/[₮,]/g, ''));
    return sum + (price * (item.qty || 1));
  }, 0);

  console.log('CartDrawer isOpen:', isOpen); // Debug
  console.log('Cart items:', cart); // Debug

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Сагс</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-content">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <ShoppingBag size={64} strokeWidth={1} />
              <p>Таны сагс хоосон байна</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  
                  <div className="cart-item-info">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <p className="cart-item-price">{item.price}</p>
                    
                    <div className="cart-item-actions">
                      <div className="quantity-controls">
                        <button
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="quantity">{item.qty || 1}</span>
                        <button
                          className="qty-btn"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      <button
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Нийт:</span>
              <span className="total-amount">₮{cartTotal.toLocaleString()}</span>
            </div>
            <button className="checkout-btn">Захиалах</button>
          </div>
        )}
      </div>
    </>
  );
}