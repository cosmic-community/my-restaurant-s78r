import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://imgix.cosmicjs.com/d463d160-5877-11f1-876b-2597f2099e23-autopilot-photo-1517248135467-4c7edcad34c4-1779740711275.jpeg?w=2400&h=1200&fit=crop&auto=format,compress"
          alt="Restaurant"
          width={1920}
          height={800}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
          A Culinary Journey<br />Awaits You
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto">
          Experience exceptional flavors, warm hospitality, and unforgettable moments at My Restaurant.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/menu" className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition shadow-lg">
            View Menu
          </Link>
          <Link href="/locations" className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-3 rounded-lg font-semibold text-lg transition shadow-lg">
            Make Reservation
          </Link>
        </div>
      </div>
    </section>
  );
}