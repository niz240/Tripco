import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const STEPS = [
  {
    number: '01',
    title: 'Find trips that fit your freedom',
    description: 'Find trips that fit your freedom, enjoy endless all our experiences.',
  },
  {
    number: '02',
    title: 'Get back to nature by travel',
    description: 'Get back to nature by travel and experience make memories.',
  },
  {
    number: '03',
    title: 'Reignite those travel tastebuds',
    description: 'Reignite those travel tastebuds, connection and these travel memories.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Kamella Diana',
    rating: 4.9,
    image: 'https://i.pravatar.cc/150?u=kamella',
    position: 'top-[10%] left-[10%]',
  },
  {
    name: 'Haikal Adam',
    rating: 4.9,
    image: 'https://i.pravatar.cc/150?u=haikal',
    position: 'top-[40%] right-[5%]',
  },
  {
    name: 'Joe Zafrana',
    rating: 4.9,
    image: 'https://i.pravatar.cc/150?u=joe',
    position: 'bottom-[10%] left-[20%]',
  },
];

export default function Memories() {
  return (
    <section className="grid grid-cols-1 items-center gap-12 px-6 py-20 md:px-12 lg:grid-cols-2 lg:px-24">
      <div>
        <h2 className="max-w-md text-4xl font-bold leading-tight text-slate-900">
          Travel to make sweet memories
        </h2>

        <div className="mt-12 space-y-12">
          {STEPS.map((step) => (
            <div key={step.number} className="relative flex gap-6">
              {/* Connector Line */}
              {step.number !== '03' && (
                <div className="absolute top-10 left-6 h-16 w-px bg-slate-200" />
              )}
              
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
                {step.number}
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  {step.description}
                </p>
                <button className="mt-4 rounded-full bg-primary px-6 py-2 text-xs font-bold text-white hover:bg-primary-hover transition-all">
                  Start your explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative aspect-square lg:aspect-auto lg:h-[600px]">
        <div className="h-full w-full overflow-hidden rounded-3xl">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000"
            alt="Mountain Landscape"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Floating Profile Cards */}
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`absolute ${t.position} flex items-center gap-3 rounded-full bg-white/90 p-2 pr-6 shadow-xl backdrop-blur-md`}
          >
            <img src={t.image} alt={t.name} className="h-10 w-10 rounded-full border-2 border-white object-cover" />
            <div>
              <p className="text-xs font-bold text-slate-900">{t.name}</p>
              <div className="flex items-center gap-1">
                <Star size={10} className="fill-yellow-400 text-yellow-400" />
                <span className="text-[10px] font-bold text-slate-500">{t.rating}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
