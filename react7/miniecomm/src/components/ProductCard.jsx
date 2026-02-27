function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>Үнэ: {product.price.toLocaleString()}₮</p>
      <button onClick={() => onAddToCart(product)}>
        Сагсанд нэмэх
      </button>
    </div>
  );
}

export default ProductCard;