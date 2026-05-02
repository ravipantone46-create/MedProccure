import { useState } from 'react'
import { ShoppingCart, Heart, Star, Search, SlidersHorizontal } from 'lucide-react'
import MedNavbar from '../components/MedNavbar'
import MedFooter from '../components/MedFooter'
import { products, categories } from '../components/MedProducts'

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLikedMap, setIsLikedMap] = useState<Record<number, boolean>>({})

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleLike = (id: number) => {
    setIsLikedMap(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen bg-background">
      <MedNavbar />
      <main className="pt-16">
        <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 text-center">All Products</h1>
            <p className="text-lg text-secondary-300 max-w-2xl mx-auto text-center mb-8">
              Browse our complete catalog of certified medical equipment.
            </p>
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-secondary-700 bg-secondary-800 text-primary-foreground placeholder-secondary-400 focus:outline-none focus:border-primary-500"
              />
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <SlidersHorizontal className="w-4 h-4 text-secondary-500" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeCategory === category
                      ? 'bg-primary-600 text-primary-foreground'
                      : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <p className="text-sm text-secondary-500 mb-6">{filteredProducts.length} products found</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group bg-background rounded-xl border border-secondary-200 overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-300">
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
                    <button onClick={() => toggleLike(product.id)} className="absolute top-3 right-3 w-8 h-8 bg-background rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform">
                      <Heart className={`w-4 h-4 ${isLikedMap[product.id] ? 'fill-red-500 text-red-500' : 'text-secondary-400'}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-primary-600 font-medium mb-1">{product.category}</p>
                    <h3 className="font-semibold text-secondary-900 mb-2 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-medium text-secondary-900">{product.rating}</span>
                      <span className="text-sm text-secondary-500">({product.reviews})</span>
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
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-secondary-500 text-lg">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <MedFooter />
    </div>
  )
}

export default ProductsPage
