import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'

function MedFooter() {
  return (
    <footer className="bg-secondary-900 text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">M+</span>
              </div>
              <span className="text-xl font-bold">MedPro</span>
            </div>
            <p className="text-secondary-400 mb-6 leading-relaxed">
              Your trusted partner for medical equipment procurement. Streamlining healthcare supply chains since 2015.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'About Us', to: '/about' },
                { label: 'Products', to: '/products' },
                { label: 'Categories', to: '/categories' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-secondary-400 hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Categories</h3>
            <ul className="space-y-3">
              {['Diagnostic Equipment', 'Surgical Instruments', 'Patient Monitoring', 'Laboratory Equipment', 'Hospital Furniture'].map((link) => (
                <li key={link}>
                  <Link to="/categories" className="text-secondary-400 hover:text-primary-400 transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-secondary-400">123 Medical District<br />San Francisco, CA 94102</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <a href="tel:+1-800-123-4567" className="text-secondary-400 hover:text-primary-400 transition-colors">+1 (800) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <a href="mailto:info@medpro.com" className="text-secondary-400 hover:text-primary-400 transition-colors">info@medpro.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">Subscribe to our newsletter</h3>
              <p className="text-secondary-400 text-sm">Get updates on new products and exclusive offers.</p>
            </div>
            <form className="flex w-full lg:w-auto gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-64 px-4 py-2.5 bg-secondary-800 border border-secondary-700 rounded-lg text-primary-foreground placeholder-secondary-500 focus:outline-none focus:border-primary-500"
              />
              <button type="submit" className="px-6 py-2.5 bg-primary-600 text-primary-foreground font-medium rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-500 text-sm">&copy; 2026 MedPro. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-secondary-500 hover:text-primary-400 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-secondary-500 hover:text-primary-400 text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-secondary-500 hover:text-primary-400 text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default MedFooter
