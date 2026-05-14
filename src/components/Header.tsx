import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          AAROHAAN
        </Link>
        <nav className="flex gap-8">
          <Link href="/about" className="text-gray-600 hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/services" className="text-gray-600 hover:text-primary transition-colors">
            Services
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-primary transition-colors">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  )
}
