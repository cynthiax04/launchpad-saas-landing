import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import Pricing from './components/sections/Pricing';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      
      <main className="relative">
        <Hero />
        <Features />
        <Pricing />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
