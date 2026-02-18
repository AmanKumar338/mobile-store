import React, { useState, useEffect } from 'react';
import { Clock, Tag, TrendingUp, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { getOffers } from '../services/api';

const SpecialOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);
        const data = await getOffers();
        setOffers(data);
      } catch (err) {
        console.error('Error fetching offers:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  return (
    <section id="offers" className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-orange-500 text-white mb-4 px-4 py-2 text-sm">
            Limited Time Offers
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Exclusive Deals & Offers
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Don't miss out on our amazing deals. Hurry up before they expire!
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-blue-600" size={48} />
          </div>
        ) : (
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <Card key={offer.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group border-2 border-transparent hover:border-blue-500">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-red-500 text-white font-bold px-3 py-1">
                    {offer.tag}
                  </Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="text-white font-bold text-2xl">
                    {offer.discount}
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {offer.title}
                </h3>
                <p className="text-slate-600 mb-4">
                  {offer.description}
                </p>
                <div className="flex items-center justify-between text-sm pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-1 text-slate-500">
                    <Clock size={16} />
                    <span>Valid till {new Date(offer.validTill).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</span>
                  </div>
                  <Tag size={16} className="text-orange-500" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        )}

        {/* Additional Benefits */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-blue-600" size={32} />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Exchange Offers</h4>
            <p className="text-slate-600">Get the best value for your old phone with our exchange program</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="text-green-600" size={32} />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">No Cost EMI</h4>
            <p className="text-slate-600">Easy installment options available on all major credit cards</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="text-purple-600" size={32} />
            </div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Same Day Delivery</h4>
            <p className="text-slate-600">Get your new phone delivered within hours of purchase</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
