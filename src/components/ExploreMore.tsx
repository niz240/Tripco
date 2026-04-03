import { Star, Heart, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

const CATEGORIES = [
  'Popular destination',
  'Islands',
  'Surfing',
  'Nation parks',
  'Lake',
  'Beach',
  'Camp',
];

const DESTINATIONS = [
  { id: 1, title: 'Amalfi Coast', price: '$148/Pax', rating: 4.9, image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=400' },
  { id: 2, title: 'Taj Mahal', price: '$140/Pax', rating: 4.9, image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=400' },
  { id: 3, title: 'Tanah Gajah', price: '$148/Pax', rating: 4.5, image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=400' },
  { id: 4, title: 'Osaka Castle', price: '$156/Pax', rating: 4.9, image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&q=80&w=400' },
  { id: 5, title: 'Cape Reinga', price: '$164/Pax', rating: 4.9, image: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&q=80&w=400' },
  { id: 6, title: 'Sorrento, Italy', price: '$172/Pax', rating: 4.9, image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=400' },
];

export default function ExploreMore() {
  const [activeCategory, setActiveCategory] = useState('Popular destination');

  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">Explore more</h2>
      </div>

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-6 py-2 text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
          <SlidersHorizontal size={16} />
          Filters
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {DESTINATIONS.map((dest) => (
          <div key={dest.id} className="group cursor-pointer">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <img
                src={dest.image}
                alt={dest.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-white backdrop-blur-sm hover:bg-white hover:text-red-500 transition-all">
                <Heart size={14} />
              </button>
              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/40 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                <Star size={10} className="fill-yellow-400 text-yellow-400" />
                {dest.rating}
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-sm font-bold text-slate-900">{dest.title}</h3>
              <p className="text-xs font-bold text-primary">{dest.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button className="rounded-lg bg-primary px-10 py-3 text-sm font-bold text-white hover:bg-primary-hover transition-all shadow-lg shadow-primary/20">
          Show more
        </button>
      </div>
    </section>
  );
}
