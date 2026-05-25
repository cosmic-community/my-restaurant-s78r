// app/menu/[slug]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMenuItem, getMetafieldValue } from '@/lib/cosmic';
import DietaryBadge from '@/components/DietaryBadge';

export default async function MenuItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getMenuItem(slug);

  if (!item) notFound();

  const name = getMetafieldValue(item.metadata?.name) || item.title;
  const description = getMetafieldValue(item.metadata?.description);
  const price = item.metadata?.price;
  const image = item.metadata?.featured_image;
  const dietary = item.metadata?.dietary_info || [];
  const category = item.metadata?.category;
  const categoryName = category ? getMetafieldValue(category.metadata?.name) || category.title : '';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link href="/menu" className="text-brand-600 hover:text-brand-700 mb-6 inline-block">← Back to Menu</Link>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        {image && (
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <img
              src={`${image.imgix_url}?w=1600&h=1200&fit=crop&auto=format,compress`}
              alt={name}
              width={800}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div>
          {categoryName && <p className="text-brand-600 font-medium mb-2 uppercase tracking-wide text-sm">{categoryName}</p>}
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">{name}</h1>
          {price !== undefined && price !== null && (
            <p className="text-3xl font-bold text-brand-600 mb-6">${Number(price).toFixed(2)}</p>
          )}
          {description && <p className="text-gray-700 text-lg leading-relaxed mb-6">{description}</p>}
          {dietary.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Dietary Information</h3>
              <div className="flex flex-wrap gap-2">
                {dietary.map((d: string) => <DietaryBadge key={d} label={d} />)}
              </div>
            </div>
          )}
          <Link href="/locations" className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-semibold transition">
            Reserve a Table
          </Link>
        </div>
      </div>
    </div>
  );
}