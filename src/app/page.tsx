import Link from 'next/link'

export default function Home() {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            Welcome to AAROHAAN
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            A modern, informative company website
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/about" className="block p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold mb-4">About Us</h2>
            <p className="text-gray-600">Learn more about our company, mission, and values.</p>
          </Link>

          <Link href="/services" className="block p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold mb-4">Services</h2>
            <p className="text-gray-600">Discover the services and solutions we offer to our clients.</p>
          </Link>

          <Link href="/contact" className="block p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold mb-4">Contact</h2>
            <p className="text-gray-600">Get in touch with our team for inquiries and support.</p>
          </Link>
        </div>
      </div>
    </section>
  )
}
