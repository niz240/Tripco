import { Star, Heart } from 'lucide-react';

const PLACES = [
  {
    id: 1,
    title: 'SC. Mindanou',
    location: 'Bali, Indonesia',
    rating: 4.9,
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 2,
    title: 'Disneyland Tokyo',
    location: 'Disneyland Tokyo',
    rating: 4.9,
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1542708993627-b6e5bbae43c4?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 3,
    title: 'Tousand Island',
    location: 'Tousand Island',
    rating: 4.9,
    discount: '25% OFF',
    image: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 4,
    title: 'Basilika Santo',
    location: 'Basilika Santo',
    rating: 4.9,
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1548678967-f1fc5d33934d?auto=format&fit=crop&q=80&w=600',
  },
];

export default function PopularPlaces() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Popular Place</h2>
        <p className="mt-2 text-slate-500">Let's enjoy this heaven on earth</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PLACES.map((place) => (
          <div key={place.id} className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={place.image}
                alt={place.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 rounded-lg bg-orange-500/90 px-2 py-1 text-[10px] font-bold text-white uppercase">
                {place.discount}
              </div>
              <button className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white hover:text-red-500 transition-all">
                <Heart size={16} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900">{place.title}</h3>
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-bold text-slate-900">{place.rating}</span>
                </div>
              </div>
              <p className="mt-1 text-xs text-slate-400">{place.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
