// app/locations/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLocation, getMetafieldValue } from '@/lib/cosmic';

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const location = await getLocation(slug);

  if (!location) notFound();

  const name = getMetafieldValue(location.metadata?.location_name) || location.title;
  const address = getMetafieldValue(location.metadata?.address);
  const phone = getMetafieldValue(location.metadata?.phone);
  const email = getMetafieldValue(location.metadata?.email);
  const hours = getMetafieldValue(location.metadata?.hours);
  const image = location.metadata?.featured_image;
  const reservationUrl = getMetafieldValue(location.metadata?.reservation_url);
  const acceptsReservations = location.metadata?.accepts_reservations;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/locations" className="text-brand-600 hover:text-brand-700 mb-6 inline-block">← Back to Locations</Link>
      
      {image && (
        <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-lg mb-10">
          <img
            src={`${image.imgix_url}?w=2400&h=1029&fit=crop&auto=format,compress`}
            alt={name}
            width={1200}
            height={514}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8">{name}</h1>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          {address && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600 mb-2">📍 Address</h3>
              <p className="text-gray-700 text-lg whitespace-pre-line">{address}</p>
            </div>
          )}
          {phone && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600 mb-2">📞 Phone</h3>
              <a href={`tel:${phone}`} className="text-gray-700 text-lg hover:text-brand-600">{phone}</a>
            </div>
          )}
          {email && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600 mb-2">✉️ Email</h3>
              <a href={`mailto:${email}`} className="text-gray-700 text-lg hover:text-brand-600">{email}</a>
            </div>
          )}
        </div>

        <div>
          {hours && (
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600 mb-3">🕐 Hours</h3>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">{hours}</p>
            </div>
          )}
          {acceptsReservations && reservationUrl && (
            <a
              href={reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-brand-600 hover:bg-brand-700 text-white px-6 py-4 rounded-lg font-semibold text-lg transition shadow-lg"
            >
              Make a Reservation
            </a>
          )}
          {acceptsReservations && !reservationUrl && phone && (
            <a
              href={`tel:${phone}`}
              className="block w-full text-center bg-brand-600 hover:bg-brand-700 text-white px-6 py-4 rounded-lg font-semibold text-lg transition shadow-lg"
            >
              Call to Reserve
            </a>
          )}
        </div>
      </div>
    </div>
  );
}