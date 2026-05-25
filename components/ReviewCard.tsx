import { Review } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

export default function ReviewCard({ review }: { review: Review }) {
  if (!review) return null;

  const name = getMetafieldValue(review.metadata?.reviewer_name) || review.title;
  const rating = review.metadata?.rating || 0;
  const text = getMetafieldValue(review.metadata?.review_text);
  const date = getMetafieldValue(review.metadata?.review_date);
  const location = review.metadata?.location;
  const locationName = location ? getMetafieldValue(location.metadata?.location_name) || location.title : '';

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition border border-gray-100">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={i < Number(rating) ? 'text-yellow-400' : 'text-gray-300'}>★</span>
        ))}
      </div>
      {text && <p className="text-gray-700 italic mb-4 leading-relaxed">"{text}"</p>}
      <div className="border-t pt-4">
        <p className="font-semibold text-gray-900">{name}</p>
        {locationName && <p className="text-sm text-gray-500">{locationName}</p>}
        {date && <p className="text-xs text-gray-400 mt-1">{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>}
      </div>
    </div>
  );
}