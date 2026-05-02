import { Link } from 'react-router-dom'
import { Stethoscope, Monitor, Scissors, Wind, BedDouble, FlaskConical, Activity, Microscope } from 'lucide-react'
import MedNavbar from '../components/MedNavbar'
import MedFooter from '../components/MedFooter'

const categoryData = [
  {
    name: 'Diagnostic Equipment',
    description: 'Blood pressure monitors, thermometers, pulse oximeters and more diagnostic tools.',
    icon: Stethoscope,
    count: 142,
    image: 'https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Cardiac Care',
    description: 'ECG machines, defibrillators, cardiac monitors and heart care equipment.',
    icon: Activity,
    count: 87,
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Surgical Tools',
    description: 'Precision surgical instruments, kits, and accessories for operating rooms.',
    icon: Scissors,
    count: 234,
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Respiratory Care',
    description: 'Oxygen concentrators, ventilators, nebulizers and breathing support devices.',
    icon: Wind,
    count: 96,
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Hospital Furniture',
    description: 'Electric beds, examination tables, medical carts and hospital furnishings.',
    icon: BedDouble,
    count: 178,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Patient Monitoring',
    description: 'Vital signs monitors, telemetry systems and patient tracking solutions.',
    icon: Monitor,
    count: 63,
    image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Laboratory Equipment',
    description: 'Centrifuges, analyzers, microscopes and lab testing instruments.',
    icon: FlaskConical,
    count: 115,
    image: 'https://images.unsplash.com/photo-1582719471384-894fbb16f461?w=400&auto=format&fit=crop&q=60',
  },
  {
    name: 'Imaging & Radiology',
    description: 'X-ray machines, ultrasound systems, and medical imaging equipment.',
    icon: Microscope,
    count: 52,
    image: 'https://images.unsplash.com/photo-1516069677018-378515003435?w=400&auto=format&fit=crop&q=60',
  },
]

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <MedNavbar />
      <main className="pt-16">
        <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">Product Categories</h1>
            <p className="text-lg text-secondary-300 max-w-2xl mx-auto">
              Explore our comprehensive range of medical equipment categories, each featuring certified products from trusted manufacturers.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categoryData.map((cat) => {
                const Icon = cat.icon
                return (
                  <Link
                    key={cat.name}
                    to="/products"
                    className="group bg-background rounded-xl border border-secondary-200 overflow-hidden hover:shadow-lg hover:border-primary-200 transition-all duration-300"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/70 to-transparent" />
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary-foreground" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-secondary-900 mb-1">{cat.name}</h3>
                      <p className="text-sm text-secondary-500 mb-3 line-clamp-2">{cat.description}</p>
                      <span className="text-xs font-medium text-primary-600">{cat.count} products</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <MedFooter />
    </div>
  )
}

export default CategoriesPage
