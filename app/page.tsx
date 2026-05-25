import Link from 'next/link';
import Hero from '@/components/Hero';
import MenuItemCard from '@/components/MenuItemCard';
import ReviewCard from '@/components/ReviewCard';
import LocationCard from '@/components/LocationCard';
import { getFeaturedMenuItems, getReviews, getLocations } from '@/lib/cosmic';

export default async function HomePage() {
  const [featured, reviews, locations] = await Promise.all([
    getFeaturedMenuItems(),
    getReviews(),
    getLocations()
  ]);

  const topReviews = reviews.slice(0, 3);
  const topLocations = locations.slice(0, 3);

  return (
    <div>
      <Hero />

      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Featured Dishes</h2>
            <p className="text-gray-600 text-lg">Discover our chef's signature creations</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.slice(0, 6).map(item => <MenuItemCard key={item.id} item={item} />)}
          </div>
          <div className="text-center mt-10">
            <Link href="/menu" className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-lg font-semibold transition">
              View Full Menu
            </Link>
          </div>
        </section>
      )}

      {topLocations.length > 0 && (
        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Locations</h2>
              <p className="text-gray-600 text-lg">Find us near you</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topLocations.map(loc => <LocationCard key={loc.id} location={loc} />)}
            </div>
          </div>
        </section>
      )}

      {topReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">What Our Guests Say</h2>
            <p className="text-gray-600 text-lg">Hear from our wonderful customers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {topReviews.map(review => <ReviewCard key={review.id} review={review} />)}
          </div>
        </section>
      )}
    </div>
  );
}