import React from 'react';
import { allProducts } from '../data/allProducts';
import { ProductCard } from './ProductCard';

export const NewArrivals: React.FC = () => {
  const newProducts = allProducts.filter(p => p.newArrival).slice(0, 4);

  return (
    <div id="new" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#8B1538] mb-4">New Arrivals</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-600">Discover our latest collection of stunning jewellery pieces</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
