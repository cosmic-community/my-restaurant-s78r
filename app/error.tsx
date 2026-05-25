'use client';

import Link from 'next/link';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Something went wrong</h1>
      <p className="text-gray-600 mb-8">{error.message || 'An unexpected error occurred.'}</p>
      <div className="flex gap-4 justify-center">
        <button onClick={reset} className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-lg font-semibold transition">
          Try again
        </button>
        <Link href="/" className="bg-gray-200 hover:bg-gray-300 text-gray-900 px-6 py-3 rounded-lg font-semibold transition">
          Home
        </Link>
      </div>
    </div>
  );
}