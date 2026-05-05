import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Pricing - VPR Detail',
  description: 'Our service pricing and packages',
}

export default function Pricing() {
  const packages = [
    {
      id: 1,
      name: 'Starter',
      description: 'Perfect for regular maintenance',
      price: '$149',
      features: [
        'Exterior wash & dry',
        'Tire shine',
        'Interior vacuum',
        'Dashboard wipe'
      ]
    },
    {
      id: 2,
      name: 'Professional',
      description: 'Most popular package',
      price: '$399',
      features: [
        'All Starter services',
        'Interior steam clean',
        'Ceramic coating',
        'Glass treatment',
        'Wheel restoration'
      ],
      highlighted: true
    },
    {
      id: 3,
      name: 'Premium',
      description: 'Complete protection',
      price: '$899',
      features: [
        'All Professional services',
        'Paint Protection Film',
        'Leather conditioning',
        'Engine bay detailing',
        '3-year warranty',
        'Free annual touch-up'
      ]
    },
  ]

  return (
    <main>
      <Navigation />
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h1 className="section-title text-center">Pricing Packages</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map(pkg => (
              <div 
                key={pkg.id} 
                className={`rounded-lg p-8 transition ${
                  pkg.highlighted 
                    ? 'bg-amber-500 text-white transform scale-105 shadow-xl' 
                    : 'bg-white shadow-md hover:shadow-lg'
                }`}
              >
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className={`text-sm mb-6 ${pkg.highlighted ? 'text-amber-100' : 'text-gray-600'}`}>{pkg.description}</p>
                <div className="text-4xl font-bold mb-8">{pkg.price}</div>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-3">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition ${
                  pkg.highlighted
                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                    : 'bg-amber-500 text-white hover:bg-amber-600'
                }`}>
                  Choose Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
