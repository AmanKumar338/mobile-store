import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SpecialOffers from './components/SpecialOffers';
import ProductCatalog from './components/ProductCatalog';
import PhoneComparison from './components/PhoneComparison';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <SpecialOffers />
        <ProductCatalog />
        <PhoneComparison />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
