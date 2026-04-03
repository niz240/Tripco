import { MapPin, Facebook, Instagram, Youtube, Twitter, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 px-6 pt-20 pb-10 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
              <MapPin size={18} fill="currentColor" />
            </div>
            <span className="text-xl font-bold text-slate-900">Tripco</span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            Discover the world's most beautiful destinations with Tripco. Your journey starts here.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Youtube size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-slate-900">About</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-slate-900">Company</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-primary transition-colors">Brand</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Travels</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-bold text-slate-900">Newsletter</h4>
          <p className="mb-6 text-sm text-slate-500">
            Subscribe to our email address, and evenns newsletter ads and more.
          </p>
          <div className="flex gap-2 rounded-lg bg-white p-1 shadow-sm">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-3 py-2 text-sm outline-none placeholder:text-slate-400"
            />
            <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white hover:bg-primary-hover transition-all">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-20 border-t border-slate-200 pt-10 text-center text-xs text-slate-400">
        © 2026 Tripco. All rights reserved.
      </div>
    </footer>
  );
}
