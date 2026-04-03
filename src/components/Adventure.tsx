import { ChevronLeft, ChevronRight } from 'lucide-react';

const STAMPS = [
  { name: 'PARIS', color: 'text-purple-600', border: 'border-purple-600' },
  { name: 'NEW YORK', color: 'text-blue-600', border: 'border-blue-600' },
  { name: 'SEOUL', color: 'text-red-600', border: 'border-red-600' },
  { name: 'BALI', color: 'text-green-600', border: 'border-green-600' },
];

export default function Adventure() {
  return (
    <section className="px-6 py-20 md:px-12 lg:px-24">
      <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
        <h2 className="max-w-[200px] text-3xl font-bold text-slate-900">
          Let's go on an adventure
        </h2>

        <div className="flex items-center gap-6 overflow-hidden">
          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-50">
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-8">
            {STAMPS.map((stamp) => (
              <div
                key={stamp.name}
                className={`flex h-16 w-32 items-center justify-center rounded-xl border-2 border-dashed ${stamp.border} ${stamp.color} rotate-[-5deg] font-black tracking-widest opacity-60 hover:opacity-100 transition-opacity cursor-default`}
              >
                {stamp.name}
              </div>
            ))}
          </div>

          <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-400 hover:bg-slate-50">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
