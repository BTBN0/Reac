import ProductCard from './ProductCard';
import '../styles/ProductSection.css';

export default function ProductSection({ title, products, onAddToCart }) {
  return (
    <section className="container">
      <h2 className="section-title">{title}</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}