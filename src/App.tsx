import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularPlaces from './components/PopularPlaces';
import Memories from './components/Memories';
import ExploreMore from './components/ExploreMore';
import Adventure from './components/Adventure';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <PopularPlaces />
      <Memories />
      <ExploreMore />
      <Adventure />
      <CTA />
      <Footer />
    </main>
  );
}
