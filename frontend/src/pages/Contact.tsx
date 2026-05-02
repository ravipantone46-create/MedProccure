import { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react'
import MedNavbar from '../components/MedNavbar'
import MedFooter from '../components/MedFooter'
import { useToast } from '@/hooks/use-toast'

const ContactPage = () => {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', subject: '', message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({ title: 'Message sent!', description: 'We\'ll get back to you within 24 hours.' })
    setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-background">
      <MedNavbar />
      <main className="pt-16">
        <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">Contact Us</h1>
            <p className="text-lg text-secondary-300 max-w-2xl mx-auto">
              Have questions? Our team is ready to help you find the right medical equipment for your needs.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-secondary-900 mb-6">Get in Touch</h2>
                  <p className="text-secondary-600 leading-relaxed">
                    Whether you need a product quote, technical support, or want to become a supplier, 
                    we&apos;re here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: MapPin, label: 'Visit Us', value: '123 Medical District\nSan Francisco, CA 94102' },
                    { icon: Phone, label: 'Call Us', value: '+1 (800) 123-4567' },
                    { icon: Mail, label: 'Email Us', value: 'info@medpro.com' },
                    { icon: Clock, label: 'Business Hours', value: 'Mon - Fri: 8:00 AM - 6:00 PM PST' },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label} className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-primary-700" />
                        </div>
                        <div>
                          <p className="font-medium text-secondary-900 text-sm">{item.label}</p>
                          <p className="text-secondary-600 text-sm whitespace-pre-line">{item.value}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="bg-background rounded-xl border border-secondary-200 p-8">
                  <h3 className="text-xl font-semibold text-secondary-900 mb-6">Send us a message</h3>
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    {[
                      { key: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                      { key: 'email', label: 'Email', type: 'email', placeholder: 'john@hospital.com' },
                      { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 (555) 000-0000' },
                      { key: 'company', label: 'Organization', type: 'text', placeholder: 'Hospital Name' },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-sm font-medium text-secondary-700 mb-2">{field.label}</label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.key as keyof typeof formData]}
                          onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                          className="w-full px-4 py-2.5 border border-secondary-200 rounded-lg text-secondary-900 placeholder-secondary-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                          required={field.key === 'name' || field.key === 'email'}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 border border-secondary-200 rounded-lg text-secondary-900 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="quote">Product Quote</option>
                      <option value="support">Technical Support</option>
                      <option value="supplier">Become a Supplier</option>
                      <option value="demo">Request a Demo</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-secondary-700 mb-2">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us how we can help..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 border border-secondary-200 rounded-lg text-secondary-900 placeholder-secondary-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 resize-none"
                      required
                    />
                  </div>
                  <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-primary-foreground font-medium rounded-lg hover:bg-primary-700 transition-colors">
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <MedFooter />
    </div>
  )
}

export default ContactPage
