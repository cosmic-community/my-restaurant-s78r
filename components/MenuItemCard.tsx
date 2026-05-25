import Link from 'next/link';
import { MenuItem } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';
import DietaryBadge from '@/components/DietaryBadge';

export default function MenuItemCard({ item }: { item: MenuItem }) {
  if (!item) return null;

  const name = getMetafieldValue(item.metadata?.name) || item.title;
  const description = getMetafieldValue(item.metadata?.description);
  const price = item.metadata?.price;
  const image = item.metadata?.featured_image;
  const dietary = item.metadata?.dietary_info || [];

  return (
    <Link href={`/menu/${item.slug}`} className="block group">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
        {image && (
          <div className="aspect-[4/3] overflow-hidden bg-gray-100">
            <img
              src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={name}
              width={400}
              height={300}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-5">
          <div className="flex justify-between items-start gap-3 mb-2">
            <h3 className="text-xl font-serif font-semibold text-gray-900 group-hover:text-brand-600 transition">{name}</h3>
            {price !== undefined && price !== null && (
              <span className="text-lg font-bold text-brand-600 whitespace-nowrap">${Number(price).toFixed(2)}</span>
            )}
          </div>
          {description && <p className="text-gray-600 text-sm line-clamp-2 mb-3">{description}</p>}
          {dietary.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {dietary.map((d: string) => <DietaryBadge key={d} label={d} />)}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}