import React from 'react';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';
import AppShowcase from './components/AppShowcase';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen w-full bg-slate-950">
      <HeroSection />
      <FeatureGrid />
      <AppShowcase />
      <Footer />
    </div>
  );
}

export default App;
