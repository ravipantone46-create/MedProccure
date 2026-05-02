import { ArrowRight, Shield, Truck, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative pt-16 overflow-hidden">
      <div className="relative bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-700/20 border border-primary-500/30 rounded-full mb-6">
                <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
                <span className="text-primary-300 text-sm font-medium">Trusted by 500+ Healthcare Providers</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-primary-foreground">
                Infrastructure to Power the Future of{' '}
                <span className="text-primary-400">Healthcare</span>
              </h1>
              
              <p className="text-lg text-secondary-300 mb-8 max-w-xl leading-relaxed">
                Effortlessly procure medical devices, unlock nationwide supplier networks, 
                and reduce manual work with MedPro&apos;s digital procurement platform.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-primary-foreground font-medium rounded-lg hover:bg-primary-700 transition-colors">
                  Browse Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-primary-foreground font-medium rounded-lg hover:bg-white/20 transition-colors border border-white/20">
                  Request Demo
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1583912086096-8c60d75a53f9?w=800&auto=format&fit=crop&q=60"
                  alt="Modern medical equipment and devices"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent"></div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-background rounded-xl shadow-xl p-4 hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary-700" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-secondary-900">99.9%</p>
                    <p className="text-sm text-secondary-600">Quality Assured</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-secondary-50 border-y border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-secondary-500 mb-6">Trusted by leading healthcare institutions</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {['HealthCorp', 'MedTech Labs', 'CareFirst', 'Vitality', 'BioMed Systems'].map((company) => (
              <span key={company} className="text-secondary-400 font-semibold text-lg">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary-700" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary-900">Certified Products</h3>
                <p className="text-sm text-secondary-600">FDA & CE approved devices</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Truck className="w-6 h-6 text-primary-700" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary-900">Fast Delivery</h3>
                <p className="text-sm text-secondary-600">Express shipping available</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary-700" />
              </div>
              <div>
                <h3 className="font-semibold text-secondary-900">24/7 Support</h3>
                <p className="text-sm text-secondary-600">Dedicated account managers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
