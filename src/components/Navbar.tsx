import { cn } from '@/src/lib/utils';
import { MapPin } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 lg:px-24">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
          <MapPin size={18} fill="currentColor" />
        </div>
        <span className="text-xl font-bold text-white">Tripco</span>
      </div>

      <div className="hidden items-center gap-8 md:flex">
        <a href="#" className="text-sm font-medium text-white hover:text-primary transition-colors">Home</a>
        <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Company</a>
        <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Blog</a>
        <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Contact</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-sm font-medium text-white hover:text-primary transition-colors">Login</button>
        <button className="rounded-full bg-primary px-6 py-2 text-sm font-medium text-white hover:bg-primary-hover transition-all shadow-lg shadow-primary/20">
          Sign up
        </button>
      </div>
    </nav>
  );
}
