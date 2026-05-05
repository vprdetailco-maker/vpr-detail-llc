import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Gallery - VPR Detail',
  description: 'View our recent detailing projects',
}

export default function Gallery() {
  const images = [
    { id: 1, title: 'Luxury Car Ceramic Coating', category: 'Ceramic Coating' },
    { id: 2, title: 'Deep Interior Cleaning', category: 'Interior Detailing' },
    { id: 3, title: 'Paint Protection Film Application', category: 'PPF' },
    { id: 4, title: 'Wheel Restoration', category: 'Wheels' },
    { id: 5, title: 'Headlight Restoration', category: 'Restoration' },
    { id: 6, title: 'Full Vehicle Detail', category: 'Full Detail' },
  ]

  return (
    <main>
      <Navigation />
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h1 className="section-title text-center">Our Work</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map(image => (
              <div key={image.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
                <div className="bg-gradient-to-br from-gray-300 to-gray-400 h-48 flex items-center justify-center">
                  <span className="text-gray-600 text-center px-4">[Project Image]</span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900">{image.title}</h3>
                  <p className="text-sm text-amber-600">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8">Images coming soon - Add your project photos to this gallery</p>
        </div>
      </section>
      <Footer />
    </main>
  )
}
