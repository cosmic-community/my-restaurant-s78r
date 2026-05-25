import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-serif font-bold text-brand-700">
          🍽️ My Restaurant
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 hover:text-brand-600 font-medium transition">Home</Link>
          <Link href="/menu" className="text-gray-700 hover:text-brand-600 font-medium transition">Menu</Link>
          <Link href="/locations" className="text-gray-700 hover:text-brand-600 font-medium transition">Locations</Link>
          <Link href="/reviews" className="text-gray-700 hover:text-brand-600 font-medium transition">Reviews</Link>
        </div>
        <Link href="/locations" className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2 rounded-lg font-medium transition">
          Reserve
        </Link>
      </nav>
    </header>
  );
}