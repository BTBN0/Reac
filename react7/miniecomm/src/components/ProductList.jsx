import ProductCard from './ProductCard'

function ProductList({ products, onAddToCart }) {
  return (
    <div className="products">
      <h2>Барааны Жагсаалт</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;