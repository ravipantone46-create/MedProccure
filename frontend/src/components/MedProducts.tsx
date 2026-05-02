import { ShoppingCart, Heart, Star, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export const products = [
  {
    id: 1,
    name: 'Digital Blood Pressure Monitor',
    category: 'Diagnostic Equipment',
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=400&auto=format&fit=crop&q=60',
    badge: 'Best Seller' as string | null,
  },
  {
    id: 2,
    name: 'Portable ECG Machine',
    category: 'Cardiac Care',
    price: 1299.99,
    originalPrice: null as number | null,
    rating: 4.9,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&auto=format&fit=crop&q=60',
    badge: 'New' as string | null,
  },
  {
    id: 3,
    name: 'Surgical Instrument Set',
    category: 'Surgical Tools',
    price: 899.99,
    originalPrice: 999.99,
    rating: 4.7,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&auto=format&fit=crop&q=60',
    badge: null as string | null,
  },
  {
    id: 4,
    name: 'Medical Oxygen Concentrator',
    category: 'Respiratory Care',
    price: 1599.99,
    originalPrice: 1799.99,
    rating: 4.9,
    reviews: 203,
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&auto=format&fit=crop&q=60',
    badge: 'Top Rated' as string | null,
  },
  {
    id: 5,
    name: 'Infrared Thermometer Pro',
    category: 'Diagnostic Equipment',
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.6,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=60',
    badge: null as string | null,
  },
  {
    id: 6,
    name: 'Hospital Bed - Electric',
    category: 'Hospital Furniture',
    price: 2499.99,
    originalPrice: null as number | null,
    rating: 4.8,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&auto=format&fit=crop&q=60',
    badge: 'Premium' as string | null,
  },
]

export const categories = ['All', 'Diagnostic Equipment', 'Cardiac Care', 'Surgical Tools', 'Respiratory Care', 'Hospital Furniture']

interface Product {
  id: number
  name: string
  category: string
  price: number
  originalPrice: number | null
  rating: number
  reviews: number
  image: string
  badge: string | null
}

function ProductCard({ product }: { product: Product }) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <div className="group bg-background rounded-xl border border-secondary-200 overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-secondary-100">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded-md ${
            product.badge === 'Best Seller' ? 'bg-primary-600 text-primary-foreground' :
            product.badge === 'New' ? 'bg-secondary-900 text-primary-foreground' :
            product.badge === 'Top Rated' ? 'bg-amber-500 text-primary-foreground' :
            'bg-primary-100 text-primary-800'
          }`}>
            {product.badge}
          </span>
        )}
        <button onClick={() => setIsLiked(!isLiked)} className="absolute top-3 right-3 w-8 h-8 bg-background rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-secondary-400'}`} />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-primary-600 font-medium mb-1">{product.category}</p>
        <h3 className="font-semibold text-secondary-900 mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-medium text-secondary-900">{product.rating}</span>
          <span className="text-sm text-secondary-500">({product.reviews} reviews)</span>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg font-bold text-secondary-900">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-sm text-secondary-400 line-through">${product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-primary-foreground font-medium rounded-lg hover:bg-primary-700 transition-colors">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  )
}

function MedProducts() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="products" className="py-16 lg:py-24 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-secondary-900 mb-4">Featured Medical Equipment</h2>
          <p className="text-secondary-600 max-w-2xl mx-auto">
            Browse our selection of certified medical devices and equipment from trusted manufacturers worldwide.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                activeCategory === category
                  ? 'bg-primary-600 text-primary-foreground'
                  : 'bg-background text-secondary-600 hover:bg-secondary-100 border border-secondary-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-secondary-900 text-primary-foreground font-medium rounded-lg hover:bg-secondary-800 transition-colors">
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default MedProducts
