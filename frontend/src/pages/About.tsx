import { Shield, Users, Globe, Award, Target, Heart } from 'lucide-react'
import MedNavbar from '../components/MedNavbar'
import MedFooter from '../components/MedFooter'

const stats = [
  { label: 'Healthcare Providers', value: '500+' },
  { label: 'Products Listed', value: '10,000+' },
  { label: 'Countries Served', value: '25+' },
  { label: 'Years of Experience', value: '10+' },
]

const values = [
  { icon: Shield, title: 'Quality First', description: 'Every product is FDA & CE certified, ensuring the highest standards of safety and reliability.' },
  { icon: Users, title: 'Customer Focused', description: 'Dedicated account managers and 24/7 support to ensure your procurement runs smoothly.' },
  { icon: Globe, title: 'Global Network', description: 'Access to a nationwide network of verified suppliers and manufacturers.' },
  { icon: Award, title: 'Innovation', description: 'Continuously improving our platform with cutting-edge procurement technology.' },
  { icon: Target, title: 'Transparency', description: 'Clear pricing, detailed product information, and honest supplier reviews.' },
  { icon: Heart, title: 'Healthcare Impact', description: 'We are driven by the mission to make healthcare procurement accessible and efficient.' },
]

const team = [
  { name: 'Dr. Sarah Chen', role: 'CEO & Co-Founder', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=60' },
  { name: 'James Rodriguez', role: 'CTO', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=60' },
  { name: 'Priya Patel', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=300&auto=format&fit=crop&q=60' },
  { name: 'Michael Brooks', role: 'Head of Sales', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=60' },
]

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <MedNavbar />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">About MedPro</h1>
            <p className="text-lg text-secondary-300 max-w-3xl mx-auto leading-relaxed">
              We&apos;re on a mission to revolutionize medical equipment procurement, making it faster, 
              more transparent, and accessible for healthcare providers worldwide.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-secondary-50 border-b border-secondary-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl lg:text-4xl font-bold text-primary-700 mb-1">{stat.value}</p>
                  <p className="text-sm text-secondary-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-secondary-900 mb-6">Our Story</h2>
                <p className="text-secondary-600 mb-4 leading-relaxed">
                  Founded in 2015, MedPro was born from a simple observation: healthcare providers spend too much 
                  time and resources on equipment procurement. Our founders, with backgrounds in both healthcare 
                  and technology, set out to build a platform that simplifies this process.
                </p>
                <p className="text-secondary-600 mb-4 leading-relaxed">
                  Today, MedPro connects over 500 healthcare providers with a network of verified suppliers, 
                  offering more than 10,000 certified medical products. Our digital procurement platform has 
                  helped hospitals and clinics reduce procurement time by up to 60%.
                </p>
                <p className="text-secondary-600 leading-relaxed">
                  We believe that better procurement leads to better patient care. By reducing the burden of 
                  supply chain management, we enable healthcare professionals to focus on what matters most 
                  — saving lives.
                </p>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&auto=format&fit=crop&q=60"
                  alt="Medical professionals in a modern hospital"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 lg:py-24 bg-secondary-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">Our Values</h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">The principles that guide everything we do at MedPro.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <div key={value.title} className="bg-background rounded-xl p-6 border border-secondary-200">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary-700" />
                    </div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-2">{value.title}</h3>
                    <p className="text-secondary-600 text-sm leading-relaxed">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-secondary-900 mb-4">Our Leadership Team</h2>
              <p className="text-secondary-600 max-w-2xl mx-auto">Meet the people driving MedPro&apos;s mission forward.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4 border-4 border-primary-100">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-semibold text-secondary-900">{member.name}</h3>
                  <p className="text-sm text-primary-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <MedFooter />
    </div>
  )
}

export default AboutPage
