import ReviewCard from '@/components/ReviewCard';
import { getReviews } from '@/lib/cosmic';

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + Number(r.metadata?.rating || 0), 0) / reviews.length
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">Customer Reviews</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
          See what our guests are saying about their experiences at My Restaurant.
        </p>
        {reviews.length > 0 && (
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-sm">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < Math.round(avgRating) ? 'text-yellow-400 text-2xl' : 'text-gray-300 text-2xl'}>★</span>
              ))}
            </div>
            <span className="font-semibold text-gray-900">{avgRating.toFixed(1)} / 5</span>
            <span className="text-gray-500 text-sm">({reviews.length} reviews)</span>
          </div>
        )}
      </div>

      {reviews.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No reviews available at this time.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(review => <ReviewCard key={review.id} review={review} />)}
        </div>
      )}
    </div>
  );
}