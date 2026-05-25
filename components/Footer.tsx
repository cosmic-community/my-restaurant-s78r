import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white text-xl font-serif font-bold mb-4">🍽️ My Restaurant</h3>
          <p className="text-sm text-gray-400">Authentic flavors, unforgettable experiences. Join us for an extraordinary dining journey.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/menu" className="hover:text-brand-400 transition">Our Menu</Link></li>
            <li><Link href="/locations" className="hover:text-brand-400 transition">Locations</Link></li>
            <li><Link href="/reviews" className="hover:text-brand-400 transition">Reviews</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Visit Us</h4>
          <p className="text-sm text-gray-400">Find your nearest location and book your table today.</p>
        </div>
      </div>
      <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} My Restaurant. All rights reserved.
      </div>
    </footer>
  );
}