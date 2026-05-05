import Link from 'next/link'

export default function CTA() {
  return (
    <section className="bg-amber-500 py-16">
      <div className="container text-center">
        <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Vehicle?</h2>
        <p className="text-lg text-white mb-8">Get in touch with us today for a free consultation</p>
        <Link href="/contact" className="bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition inline-block">
          Contact Us Now
        </Link>
      </div>
    </section>
  )
}
