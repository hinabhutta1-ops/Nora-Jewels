import React from 'react';
import { allProducts } from '../data/allProducts';
import { ProductCard } from './ProductCard';

export const BridalSpotlight: React.FC = () => {
  const bridalProducts = allProducts.filter(p => p.category === 'Bridal Sets').slice(0, 4);

  return (
    <div id="bridal" className="py-16 px-4 bg-gradient-to-br from-[#8B1538] to-[#6B1028] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Bridal Spotlight</h2>
          <p className="text-xl text-[#FFFFF0] mb-2">Show-stopping sets for your special day</p>
          <p className="text-sm">Starting from Rs. 12,500</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {bridalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <button className="bg-[#D4AF37] hover:bg-[#C49F27] text-white px-8 py-3 rounded-lg font-semibold transition mr-4">
            View Bridal Collection
          </button>
          <a href="#" className="text-white hover:text-[#D4AF37] underline transition">
            How to pick the perfect bridal set →
          </a>
        </div>
      </div>
    </div>
  );
};
