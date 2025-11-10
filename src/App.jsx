import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import IPhoneAirSection from './components/IPhoneAirSection';
import IPadAirSection from './components/IPadAirSection';
import TwoColumnSection1 from './components/TwoColumnSection1';
import TwoColumnSection2 from './components/TwoColumnSection2';
import TwoColumnSection3 from './components/TwoColumnSection3';
import SlidingSection from './components/SlidingSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Nav />
      <Hero />
      <IPhoneAirSection />
      <IPadAirSection />
      <TwoColumnSection1 />
      <TwoColumnSection2 />
      <TwoColumnSection3 />
      <SlidingSection />
      <Footer />
    </div>
  );
}

export default App;