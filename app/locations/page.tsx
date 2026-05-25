import LocationCard from '@/components/LocationCard';
import { getLocations } from '@/lib/cosmic';

export default async function LocationsPage() {
  const locations = await getLocations();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">Our Locations</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Visit us at one of our beautiful locations. Each offers a unique atmosphere and warm hospitality.
        </p>
      </div>

      {locations.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No locations available at this time.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map(loc => <LocationCard key={loc.id} location={loc} />)}
        </div>
      )}
    </div>
  );
}