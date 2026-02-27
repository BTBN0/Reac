function CartItem({ item }) {
  return (
    <div className="cart-item">
      <span>{item.name}</span>
      <span>× {item.quantity}</span>
      <span>{(item.price * item.quantity).toLocaleString()}₮</span>
    </div>
  );
}

export default CartItem;