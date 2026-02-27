function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-600">{product.category}</p>
      <p className="mt-2 font-semibold">{product.price.toLocaleString()}₮</p>
      <button
        className="mt-4 w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
export default ProductCard;