import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Services - VPR Detail',
  description: 'Explore our comprehensive detailing services',
}

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Paint Protection Film',
      description: 'Transparent protective film applied to vulnerable areas of your vehicle',
      price: 'Starting at $499'
    },
    {
      id: 2,
      title: 'Ceramic Coating',
      description: 'Professional-grade ceramic coating for long-lasting protection and shine',
      price: 'Starting at $399'
    },
    {
      id: 3,
      title: 'Interior Deep Clean',
      description: 'Complete interior detailing including steam cleaning and conditioning',
      price: 'Starting at $299'
    },
    {
      id: 4,
      title: 'Exterior Wash & Wax',
      description: 'Comprehensive exterior cleaning with professional-grade wax',
      price: 'Starting at $149'
    },
    {
      id: 5,
      title: 'Wheel Restoration',
      description: 'Deep cleaning and restoration of wheels and tires',
      price: 'Starting at $99'
    },
    {
      id: 6,
      title: 'Headlight Restoration',
      description: 'Professional restoration of cloudy or oxidized headlights',
      price: 'Starting at $79'
    },
  ]

  return (
    <main>
      <Navigation />
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h1 className="section-title text-center">Our Services</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(service => (
              <div key={service.id} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <p className="text-amber-600 font-bold text-lg">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
