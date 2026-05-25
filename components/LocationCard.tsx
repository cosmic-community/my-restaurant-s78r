import Link from 'next/link';
import { Location } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function LocationCard({ location }: { location: Location }) {
  if (!location) return null;

  const name = getMetafieldValue(location.metadata?.location_name) || location.title;
  const address = getMetafieldValue(location.metadata?.address);
  const phone = getMetafieldValue(location.metadata?.phone);
  const image = location.metadata?.featured_image;
  const acceptsReservations = location.metadata?.accepts_reservations;

  return (
    <Link href={`/locations/${location.slug}`} className="block group">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        {image && (
          <div className="aspect-[16/9] overflow-hidden bg-gray-100">
            <img
              src={`${image.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
              alt={name}
              width={600}
              height={338}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-6">
          <h3 className="text-2xl font-serif font-semibold text-gray-900 group-hover:text-brand-600 transition mb-2">{name}</h3>
          {address && (
            <p className="text-gray-600 text-sm mb-2 flex items-start gap-2">
              <span>📍</span><span>{address}</span>
            </p>
          )}
          {phone && (
            <p className="text-gray-600 text-sm mb-3 flex items-center gap-2">
              <span>📞</span><span>{phone}</span>
            </p>
          )}
          {acceptsReservations && (
            <span className="inline-block bg-brand-100 text-brand-800 text-xs font-medium px-3 py-1 rounded-full">
              Accepts Reservations
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}