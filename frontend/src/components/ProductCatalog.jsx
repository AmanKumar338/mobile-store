import React, { useState, useEffect } from 'react';
import { Search, Filter, Star, ShoppingCart, Info, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { getProducts, brands } from '../services/api';

const ProductCatalog = () => {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts({
          brand: selectedBrand !== 'All' ? selectedBrand : undefined,
          search: searchQuery || undefined
        });
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedBrand, searchQuery]);

  // Sort products
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="bg-blue-600 text-white mb-4 px-4 py-2 text-sm">
            Premium Collection
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Browse Our Products
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Explore the latest smartphones from top brands. All products are 100% authentic with manufacturer warranty.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-slate-50 p-6 rounded-2xl mb-12 border border-slate-200">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <Input
                type="text"
                placeholder="Search by brand or model..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-slate-300"
              />
            </div>

            {/* Brand Filter */}
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="bg-white border-slate-300">
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent>
                {brands.map(brand => (
                  <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="bg-white border-slate-300">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="name">Name: A to Z</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mt-4 text-sm text-slate-600">
            Showing {sortedProducts.length} products
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-blue-600" size={48} />
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-12">
            <p className="text-xl text-red-500">{error}</p>
          </div>
        )}

        {/* Products Grid */}
        {!loading && !error && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group border-2 border-transparent hover:border-blue-500">
              <div className="relative h-64 bg-slate-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {product.isNew && (
                  <Badge className="absolute top-3 left-3 bg-green-500 text-white">
                    NEW
                  </Badge>
                )}
                {product.discount > 0 && (
                  <Badge className="absolute top-3 right-3 bg-red-500 text-white font-bold">
                    {product.discount}% OFF
                  </Badge>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">Out of Stock</span>
                  </div>
                )}
              </div>

              <CardContent className="p-5">
                <div className="text-sm text-slate-500 mb-1">{product.brand}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
                  {product.name}
                </h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-semibold text-slate-900">{product.rating}</span>
                  </div>
                  <span className="text-sm text-slate-500">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</span>
                  {product.discount > 0 && (
                    <span className="text-sm text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>

                <div className="space-y-2">
                  <Button 
                    onClick={() => setSelectedProduct(product)}
                    variant="outline" 
                    className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Info size={18} className="mr-2" />
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        )}

        {!loading && !error && sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-slate-500">No products found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedProduct.name}</DialogTitle>
                <DialogDescription>{selectedProduct.brand}</DialogDescription>
              </DialogHeader>
              
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="relative h-96 bg-slate-100 rounded-xl overflow-hidden">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                  {selectedProduct.isNew && (
                    <Badge className="absolute top-3 left-3 bg-green-500 text-white">
                      NEW
                    </Badge>
                  )}
                  {selectedProduct.discount > 0 && (
                    <Badge className="absolute top-3 right-3 bg-red-500 text-white font-bold">
                      {selectedProduct.discount}% OFF
                    </Badge>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star size={20} fill="currentColor" />
                      <span className="text-lg font-semibold text-slate-900">{selectedProduct.rating}</span>
                    </div>
                    <span className="text-slate-500">({selectedProduct.reviews} reviews)</span>
                  </div>

                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="text-4xl font-bold text-slate-900">{formatPrice(selectedProduct.price)}</span>
                    {selectedProduct.discount > 0 && (
                      <span className="text-xl text-slate-400 line-through">{formatPrice(selectedProduct.originalPrice)}</span>
                    )}
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl mb-6">
                    <h4 className="font-bold text-slate-900 mb-3">Key Specifications</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Display:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.display}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Processor:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.processor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">RAM:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.ram}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Storage:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.storage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Camera:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.camera}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Battery:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.battery}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">OS:</span>
                        <span className="font-semibold text-slate-900">{selectedProduct.specs.os}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-bold text-slate-900 mb-3">Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-blue-100 text-blue-700">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a 
                      href={`https://wa.me/919876543210?text=Hi, I'm interested in ${selectedProduct.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                        WhatsApp Inquiry
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProductCatalog;
