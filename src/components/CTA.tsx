import { Play } from 'lucide-react';

export default function CTA() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Book tickets and go now!
          </h2>
          <p className="mt-4 text-slate-500">
            Video thumbal on towaling page.
          </p>
          <button className="mt-8 rounded-lg bg-primary px-10 py-4 text-lg font-bold text-white hover:bg-primary-hover transition-all shadow-xl shadow-primary/30">
            Book now
          </button>
        </div>

        <div className="relative aspect-video overflow-hidden rounded-3xl shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1000"
            alt="Kayaking"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <button className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-primary shadow-2xl transition-transform hover:scale-110">
              <Play size={32} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
