import React from 'react';
import { Smartphone, Award, Clock, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { shopInfo } from '../services/api';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-lg">
              India's Trusted Mobile Store
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Welcome to<br />
              <span className="text-blue-600">Bhawani Mobile</span><br />
              Center
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Discover the latest smartphones from top brands at unbeatable prices. 
              Your trusted partner for premium mobile phones and exceptional service.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Button 
                onClick={() => scrollToSection('products')} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
              >
                Browse Collection
              </Button>
              <Button 
                onClick={() => scrollToSection('offers')} 
                variant="outline" 
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg transition-all"
              >
                View Offers
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
                <div className="text-sm text-slate-600">Years in Business</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">50K+</div>
                <div className="text-sm text-slate-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">100%</div>
                <div className="text-sm text-slate-600">Authentic Products</div>
              </div>
            </div>
          </div>

          {/* Right Content - Features */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <Smartphone className="text-blue-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Wide Selection</h3>
                  <p className="text-slate-600">Latest models from Apple, Samsung, Google, OnePlus, and more top brands</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-3 rounded-xl">
                  <Award className="text-green-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Best Prices</h3>
                  <p className="text-slate-600">Competitive pricing with attractive exchange offers and EMI options</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <div className="flex items-start gap-4">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Shield className="text-purple-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Warranty Protection</h3>
                  <p className="text-slate-600">All products come with official manufacturer warranty and service</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Clock className="text-orange-600" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Expert Support</h3>
                  <p className="text-slate-600">Dedicated team to help you choose the perfect phone for your needs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
