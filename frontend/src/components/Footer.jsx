import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { shopInfo } from '../services/api';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white px-3 py-2 rounded-lg font-bold text-lg shadow-md">
                <span className="text-xl">BM</span>
              </div>
              <div className="ml-2">
                <h3 className="text-lg font-bold">{shopInfo.name}</h3>
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Your trusted partner for premium mobile phones. We offer the latest smartphones from top brands at competitive prices.
            </p>
            <div className="flex gap-3">
              <a 
                href={shopInfo.socialMedia.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a 
                href={shopInfo.socialMedia.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-2 rounded-lg hover:bg-pink-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href={shopInfo.socialMedia.twitter} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-slate-800 p-2 rounded-lg hover:bg-blue-400 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('products')} className="hover:text-white transition-colors">
                  Products
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('offers')} className="hover:text-white transition-colors">
                  Special Offers
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('compare')} className="hover:text-white transition-colors">
                  Compare Phones
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Top Brands */}
          <div>
            <h3 className="text-lg font-bold mb-4">Top Brands</h3>
            <ul className="space-y-2 text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">Apple</li>
              <li className="hover:text-white transition-colors cursor-pointer">Samsung</li>
              <li className="hover:text-white transition-colors cursor-pointer">Google Pixel</li>
              <li className="hover:text-white transition-colors cursor-pointer">OnePlus</li>
              <li className="hover:text-white transition-colors cursor-pointer">Xiaomi</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>{shopInfo.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0" />
                <a href={`tel:${shopInfo.phone}`} className="hover:text-white transition-colors">
                  {shopInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0" />
                <a href={`mailto:${shopInfo.email}`} className="hover:text-white transition-colors break-all">
                  {shopInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} {shopInfo.name}. All rights reserved.</p>
          <p className="mt-2">{shopInfo.timing}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
