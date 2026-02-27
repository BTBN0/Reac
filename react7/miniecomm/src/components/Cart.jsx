import CartItem from './CartItem'

function Cart({ cart, totalPrice, onClearCart }) {
  return (
    <div className="cart">
      <h2>Сагс</h2>
      {cart.length === 0 ? (
        <p>Сагс хоосон байна</p>
      ) : (
        <>
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
          <div className="total">
            <strong>Нийт үнэ: {totalPrice.toLocaleString()}₮</strong>
          </div>
          <button onClick={onClearCart} className="clear-btn">
            Сагс цэвэрлэх
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;