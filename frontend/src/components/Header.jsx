import React, { useState } from 'react';
import { Phone, Mail, MapPin, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { shopInfo } from '../services/api';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <a href={`tel:${shopInfo.phone}`} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                <Phone size={14} />
                <span>{shopInfo.phone}</span>
              </a>
              <a href={`mailto:${shopInfo.email}`} className="hidden sm:flex items-center gap-1 hover:text-blue-400 transition-colors">
                <Mail size={14} />
                <span>{shopInfo.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <MapPin size={14} />
              <span className="hidden md:inline">{shopInfo.timing}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white px-4 py-2 rounded-lg font-bold text-xl shadow-md">
              <span className="text-2xl">BM</span>
            </div>
            <div className="ml-3">
              <h1 className="text-xl font-bold text-slate-900">{shopInfo.name}</h1>
              <p className="text-xs text-slate-600">{shopInfo.tagline}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('home')} className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('products')} className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Products
            </button>
            <button onClick={() => scrollToSection('offers')} className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Offers
            </button>
            <button onClick={() => scrollToSection('compare')} className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Compare
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-blue-600 font-medium transition-colors">
              Contact
            </button>
            <Button onClick={() => scrollToSection('contact')} className="bg-blue-600 hover:bg-blue-700 text-white">
              Get In Touch
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-700 p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-3">
            <button onClick={() => scrollToSection('home')} className="text-left text-slate-700 hover:text-blue-600 font-medium py-2 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('products')} className="text-left text-slate-700 hover:text-blue-600 font-medium py-2 transition-colors">
              Products
            </button>
            <button onClick={() => scrollToSection('offers')} className="text-left text-slate-700 hover:text-blue-600 font-medium py-2 transition-colors">
              Offers
            </button>
            <button onClick={() => scrollToSection('compare')} className="text-left text-slate-700 hover:text-blue-600 font-medium py-2 transition-colors">
              Compare
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-left text-slate-700 hover:text-blue-600 font-medium py-2 transition-colors">
              Contact
            </button>
            <Button onClick={() => scrollToSection('contact')} className="bg-blue-600 hover:bg-blue-700 text-white mt-2">
              Get In Touch
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
