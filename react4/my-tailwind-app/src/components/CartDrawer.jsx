 function CartDrawer({ open, onClose, cart, updateQuantity, totalPrice }) {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg transform transition-transform ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-4 flex justify-between items-center border-b">
        <h2 className="text-xl font-bold">Cart</h2>
        <button onClick={onClose} className="text-red-500 font-bold">X</button>
      </div>

      {cart.length === 0 ? (
        <p className="p-4 text-gray-500">Your cart is empty</p>
      ) : (
        <div className="p-4 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600">{(item.price * item.quantity).toLocaleString()}₮</p>
                <div className="flex mt-1">
                  <button
                    className="px-2 bg-gray-200 rounded-l"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span className="px-2 bg-gray-100">{item.quantity}</span>
                  <button
                    className="px-2 bg-gray-200 rounded-r"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="border-t pt-2 font-bold">
            Total: {totalPrice.toLocaleString()}₮
          </div>
        </div>
      )}
    </div>
  );
}

export default CartDrawer;  