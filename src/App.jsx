import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SpectrumOfCare from './components/SpectrumOfCare';
import DayPlanner from './components/DayPlanner';
import SensorySuite from './components/SensorySuite';
import Triumphs from './components/Triumphs';
import Footer from './components/Footer';

function App() {
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.style.fontSize = largeText ? '18px' : '16px';
  }, [largeText]);

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal font-sans">
      <Navbar />
      <main>
        <Hero />
        <SpectrumOfCare />
        <DayPlanner />
        <SensorySuite />
        <Triumphs />
      </main>
      <Footer
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        largeText={largeText}
        setLargeText={setLargeText}
      />
    </div>
  );
}

export default App;
