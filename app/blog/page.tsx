import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Blog - VPR Detail',
  description: 'Tips and insights on vehicle care and detailing',
}

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'The Benefits of Ceramic Coating',
      excerpt: 'Discover why ceramic coating is the best investment for your vehicle\'s protection.',
      date: 'May 1, 2026',
      category: 'Maintenance'
    },
    {
      id: 2,
      title: 'Spring Vehicle Care Tips',
      excerpt: 'Prepare your vehicle for spring with these essential detailing tips.',
      date: 'April 28, 2026',
      category: 'Seasonal'
    },
    {
      id: 3,
      title: 'Paint Protection Film vs Ceramic Coating',
      excerpt: 'Learn the differences between PPF and ceramic coating to make the right choice.',
      date: 'April 20, 2026',
      category: 'Comparison'
    },
    {
      id: 4,
      title: 'How to Maintain Your Car\'s Shine',
      excerpt: 'Simple steps to keep your vehicle looking showroom-fresh between details.',
      date: 'April 15, 2026',
      category: 'Tips'
    },
    {
      id: 5,
      title: '5 Common Detailing Mistakes to Avoid',
      excerpt: 'Protect your investment by avoiding these common detailing mistakes.',
      date: 'April 10, 2026',
      category: 'Education'
    },
    {
      id: 6,
      title: 'Interior Detailing: More Than Cleaning',
      excerpt: 'Explore the comprehensive process of professional interior detailing.',
      date: 'April 5, 2026',
      category: 'Interior'
    },
  ]

  return (
    <main>
      <Navigation />
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h1 className="section-title text-center">Blog & Resources</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <article key={post.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer">
                <div className="bg-gradient-to-br from-amber-300 to-amber-500 h-40 flex items-center justify-center">
                  <span className="text-white text-center px-4">[Featured Image]</span>
                </div>
                <div className="p-6">
                  <span className="text-xs text-amber-600 font-semibold">{post.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <p className="text-sm text-gray-500">{post.date}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
