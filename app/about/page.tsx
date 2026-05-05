import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'About VPR Detail',
  description: 'Learn about VPR Detail and our commitment to excellence',
}

export default function About() {
  return (
    <main>
      <Navigation />
      <section className="py-20 bg-white">
        <div className="container">
          <h1 className="section-title">About VPR Detail</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                VPR Detail is dedicated to providing premium vehicle detailing and protection services. With years of experience in the industry, we've built a reputation for excellence and attention to detail.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our team of skilled professionals uses only the finest products and techniques to ensure your vehicle looks and feels its best.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-700 mb-8">
                To provide exceptional vehicle detailing services that protect and preserve the value of our clients' most valued assets.
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3 text-gray-700">
                <li>✓ Professional expertise and experience</li>
                <li>✓ Premium products and materials</li>
                <li>✓ Attention to every detail</li>
                <li>✓ Customer-focused service</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
