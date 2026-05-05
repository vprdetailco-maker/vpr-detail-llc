export default function FeaturedServices() {
  const services = [
    { id: 1, title: 'Paint Protection', description: 'Ceramic coating and PPF for long-lasting protection' },
    { id: 2, title: 'Interior Detailing', description: 'Deep cleaning and conditioning for your cabin' },
    { id: 3, title: 'Exterior Wash', description: 'Professional washing and waxing services' },
    { id: 4, title: 'Wheel & Tire', description: 'Specialized cleaning and restoration of wheels' },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <h2 className="section-title text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(service => (
            <div key={service.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
