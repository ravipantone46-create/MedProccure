import MedNavbar from '../components/MedNavbar'
import MedHero from '../components/MedHero'
import MedProducts from '../components/MedProducts'
import MedFooter from '../components/MedFooter'

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <MedNavbar />
      <main>
        <MedHero />
        <MedProducts />
      </main>
      <MedFooter />
    </div>
  )
}

export default Index
