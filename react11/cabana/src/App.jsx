import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandLogos from './components/BrandLogos';
import Features from './components/Features';
import FramerSection from './components/FramerSection';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import FAQ from './components/FAQ';

// Hash scroll component
function HashScroll() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [location]);

  return null;
}

function App() {
  return (
    <Router>
      <HashScroll />
      <div className="min-h-screen bg-black">
        {/* Hero background wrapper */}
        <div className="relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
            linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
          `,
              backgroundSize: '50px 50px'
            }}
          ></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400/40 rounded-full blur-3xl animate-glow"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/40 rounded-full blur-3xl animate-glow"></div>
          <div className="absolute top-1 left-2/3 w-96 h-96 bg-purple-400/40 rounded-full blur-3xl animate-glow"></div>
          <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-purple-400/40 rounded-full blur-3xl animate-glow"></div>
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-400/40 rounded-full blur-3xl animate-glow"></div>

          {/* Hero content */}
          <div className="relative z-10">
            <Navbar />
            <Hero />
            <BrandLogos />
          </div>
        </div>

        <div id="features">
          <Features />
        </div>

        <div id="framer">
          <FramerSection />
        </div>

        <div className="relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 flex justify-center items-center"
            style={{
              backgroundImage: `
            linear-gradient(rgba(48, 48, 48, 0.3) 2px, transparent 1px),
            linear-gradient(90deg, rgba(48, 48, 48, 0.3) 2px, transparent 1px)
          `,
              backgroundSize: '50px 50px'
            }}
          ></div>
          <div className="absolute top-200 bottom-0 right-0 left-130 w-110 h-110 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-550 bottom-0 right-0 left-130 w-110 h-110 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative ">
            <div id="testimonials">
              <Testimonials />
            </div>
            <div id="pricing">
              <Pricing />
            </div>
          </div>
        </div>

        <div id="faqs">
          <FAQ />
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;