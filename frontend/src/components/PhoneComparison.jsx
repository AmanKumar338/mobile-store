import React, { useState, useEffect } from 'react';
import { X, Plus, ArrowRightLeft, Check, X as XIcon, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { getProducts } from '../services/api';

const PhoneComparison = () => {
  const [compareSlots, setCompareSlots] = useState([null, null, null]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCompare = (slotIndex, productId) => {
    const product = products.find(p => p.id === productId);
    const newSlots = [...compareSlots];
    newSlots[slotIndex] = product;
    setCompareSlots(newSlots);
  };

  const removeFromCompare = (slotIndex) => {
    const newSlots = [...compareSlots];
    newSlots[slotIndex] = null;
    setCompareSlots(newSlots);
  };

  const clearAll = () => {
    setCompareSlots([null, null, null]);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getAvailableProducts = (currentSlotIndex) => {
    const selectedIds = compareSlots
      .map((p, idx) => idx !== currentSlotIndex && p ? p.id : null)
      .filter(id => id !== null);
    return products.filter(p => !selectedIds.includes(p.id));
  };

  const hasAnyProduct = compareSlots.some(slot => slot !== null);

  return (
    <section id="compare" className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-purple-600 text-white mb-4 px-4 py-2 text-sm">
            Smart Comparison Tool
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Compare Phones
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-6">
            Select up to 3 phones to compare their specifications side by side and make an informed decision.
          </p>
          {hasAnyProduct && (
            <Button 
              onClick={clearAll} 
              variant="outline" 
              className="border-red-500 text-red-500 hover:bg-red-50"
            >
              <X size={18} className="mr-2" />
              Clear All
            </Button>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {compareSlots.map((product, index) => (
            <Card key={index} className="border-2 border-dashed border-slate-300 bg-white hover:border-blue-500 transition-colors">
              <CardContent className="p-6">
                {product ? (
                  <div className="relative">
                    <button
                      onClick={() => removeFromCompare(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors z-10"
                    >
                      <X size={16} />
                    </button>
                    
                    <div className="h-48 bg-slate-100 rounded-lg overflow-hidden mb-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="text-sm text-slate-500 mb-1">{product.brand}</div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{product.name}</h3>
                    <div className="text-2xl font-bold text-blue-600 mb-2">{formatPrice(product.price)}</div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Plus size={32} className="text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Select Phone {index + 1}</h3>
                    <Select onValueChange={(value) => addToCompare(index, value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose a phone" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAvailableProducts(index).map(p => (
                          <SelectItem key={p.id} value={p.id}>
                            {p.brand} - {p.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {hasAnyProduct && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200">
            <div className="bg-blue-600 text-white p-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <ArrowRightLeft size={24} />
                Detailed Comparison
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left p-4 font-semibold text-slate-700 border-b border-slate-200">Specification</th>
                    {compareSlots.map((product, idx) => (
                      <th key={idx} className="p-4 border-b border-slate-200">
                        {product ? (
                          <div className="text-center">
                            <div className="text-sm text-slate-500">{product.brand}</div>
                            <div className="font-semibold text-slate-900">{product.name}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Price</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center border-b border-slate-200">
                        {product ? (
                          <div>
                            <div className="font-bold text-blue-600">{formatPrice(product.price)}</div>
                            {product.discount > 0 && (
                              <div className="text-sm text-slate-400 line-through">{formatPrice(product.originalPrice)}</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Display</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.display : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Processor</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.processor : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">RAM</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.ram : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Storage</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.storage : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Camera</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.camera : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Battery</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.battery : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Operating System</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center text-slate-900 border-b border-slate-200">
                        {product ? product.specs.os : <span className="text-slate-400">-</span>}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700 border-b border-slate-200">Rating</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center border-b border-slate-200">
                        {product ? (
                          <div className="flex items-center justify-center gap-1">
                            <span className="font-bold text-amber-500">{product.rating}</span>
                            <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
                          </div>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-medium text-slate-700">Availability</td>
                    {compareSlots.map((product, idx) => (
                      <td key={idx} className="p-4 text-center">
                        {product ? (
                          product.inStock ? (
                            <Badge className="bg-green-100 text-green-700">
                              <Check size={14} className="mr-1" />
                              In Stock
                            </Badge>
                          ) : (
                            <Badge className="bg-red-100 text-red-700">
                              <XIcon size={14} className="mr-1" />
                              Out of Stock
                            </Badge>
                          )
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PhoneComparison;
