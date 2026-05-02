import { useState } from 'react'
import { Menu, X, ShoppingCart, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-secondary-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">M+</span>
            </div>
            <span className="text-xl font-bold text-secondary-900">MedPro</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-secondary-900 hover:text-primary-700 transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-sm font-medium text-secondary-600 hover:text-primary-700 transition-colors">
              Products
            </Link>
            <Link to="/categories" className="text-sm font-medium text-secondary-600 hover:text-primary-700 transition-colors">
              Categories
            </Link>
            <Link to="/about" className="text-sm font-medium text-secondary-600 hover:text-primary-700 transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-sm font-medium text-secondary-600 hover:text-primary-700 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button className="p-2 text-secondary-600 hover:text-primary-700 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-secondary-600 hover:text-primary-700 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary-700 text-primary-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <Link to="/login" className="text-sm font-medium text-secondary-700 hover:text-primary-700 transition-colors">
              Login
            </Link>
            <Link to="/register" className="px-4 py-2 bg-primary-700 text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary-800 transition-colors">
              Register
            </Link>
          </div>

          <button className="md:hidden p-2 text-secondary-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-secondary-200">
            <nav className="flex flex-col gap-4">
              <Link to="/" className="text-sm font-medium text-secondary-900 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/products" className="text-sm font-medium text-secondary-600 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>Products</Link>
              <Link to="/categories" className="text-sm font-medium text-secondary-600 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>Categories</Link>
              <Link to="/about" className="text-sm font-medium text-secondary-600 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/contact" className="text-sm font-medium text-secondary-600 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <div className="flex items-center gap-4 pt-4 border-t border-secondary-200">
                <Link to="/login" className="text-sm font-medium text-secondary-700 hover:text-primary-700" onClick={() => setIsMenuOpen(false)}>Login</Link>
                <Link to="/register" className="px-4 py-2 bg-primary-700 text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary-800" onClick={() => setIsMenuOpen(false)}>Register</Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
