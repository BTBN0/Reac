import ProductCard from './ProductCard'

function ProductGrid({ onProductClick }) {
  const products = [
    {
      id: 1,
      name: 'MacBook Pro',
      price: 2500000,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      badge: 'SALE'
    },
    {
      id: 2,
      name: 'iPhone 15 Pro',
      price: 1500000,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      badge: null
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 250000,
      image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400',
      badge: 'NEW'
    },
    {
      id: 4,
      name: 'Apple Watch',
      price: 800000,
      image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400',
      badge: 'HOT'
    },
    {
      id: 5,
      name: 'iPad Air',
      price: 1200000,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
      badge: null
    },
    {
      id: 6,
      name: 'Magic Keyboard',
      price: 350000,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
      badge: 'SALE'
    },
    {
      id: 7,
      name: 'Mac Mini',
      price: 1800000,
      image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400',
      badge: null
    },
    {
      id: 8,
      name: 'HomePod',
      price: 450000,
      image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400',
      badge: 'NEW'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product}
          onClick={onProductClick}
        />
      ))}
    </div>
  )
}

export default ProductGrid