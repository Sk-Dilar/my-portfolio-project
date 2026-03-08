import TopBanner from './components/TopBanner';
import BottomNav from './components/BottomNav';
import BackgroundQuotes from './components/BackgroundQuotes';
import Hero from './components/Hero';
import MarqueeText from './components/MarqueeText';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#2E00FF] text-slate-100 font-body overflow-x-hidden relative">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>

      {/* Scattered handwritten quotes */}
      <BackgroundQuotes />
      
      <TopBanner />
      <Hero />
      <div className="relative z-20">
        <MarqueeText />
      </div>
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
      <BottomNav />
    </div>
  );
}

export default App;
