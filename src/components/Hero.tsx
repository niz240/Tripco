import { Bed, Plane, Bus, Car, Search, MapPin, Calendar, Users } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/src/lib/utils';

const TABS = [
  { id: 'hostelry', label: 'Hostelry', icon: Bed },
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'bus', label: 'Bus & Shuttle', icon: Bus },
  { id: 'cars', label: 'Cars', icon: Car },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('hostelry');

  return (
    <section className="relative h-[700px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000"
          alt="Tropical Beach"
          className="h-full w-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
          Explore the whole world and enjoy its beauty
        </h1>
        <p className="mt-6 text-lg text-white/90 md:text-xl">
          Find and write about your experiences around the world.
        </p>

        {/* Search Widget */}
        <div className="mt-12 w-full max-w-5xl rounded-2xl bg-white p-2 shadow-2xl">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 p-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all",
                    activeTab === tab.id
                      ? "bg-primary text-white"
                      : "text-slate-500 hover:bg-slate-100"
                  )}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-4">
            <div className="flex flex-col items-start gap-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Destination</label>
              <div className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <MapPin size={16} className="text-primary" />
                <input
                  type="text"
                  placeholder="Ball, Indonesia"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Check-in</label>
              <div className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <input
                  type="text"
                  placeholder="Sat, 2 Dec 2022"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
                <Calendar size={16} className="text-slate-400" />
              </div>
            </div>

            <div className="flex flex-col items-start gap-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Check-out</label>
              <div className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <input
                  type="text"
                  placeholder="Sun, 3 Dec 2022"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
                <Calendar size={16} className="text-slate-400" />
              </div>
            </div>

            <div className="flex flex-col items-start gap-1">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Room & Guest</label>
              <div className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <select className="w-full bg-transparent text-sm outline-none appearance-none">
                  <option>1 Room, 2 Guest</option>
                  <option>2 Room, 4 Guest</option>
                </select>
                <Users size={16} className="text-slate-400" />
              </div>
            </div>
          </div>

          <div className="p-4 pt-0">
            <button className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-white hover:bg-primary-hover transition-all shadow-lg shadow-primary/30">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
