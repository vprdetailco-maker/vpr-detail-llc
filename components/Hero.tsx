import Link from 'next/link'

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-24">
      <div className="container text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Premium Detail Services</h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">Protecting your vehicle's appearance and value</p>
        <Link href="/contact" className="btn-primary inline-block">
          Book Your Appointment
        </Link>
      </div>
    </section>
  )
}
