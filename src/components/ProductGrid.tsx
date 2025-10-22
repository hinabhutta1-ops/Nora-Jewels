import React, { useState } from 'react';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  title?: string;
  showAll?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, title, showAll = false }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const displayProducts = showAll ? products : products.slice(0, 8);

  return (
    <div className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {title && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#8B1538] mb-4">{title}</h2>
            <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setSelectedProduct} />
          ))}
        </div>

        {!showAll && products.length > 8 && (
          <div className="text-center mt-12">
            <button className="bg-[#8B1538] hover:bg-[#6B1028] text-white px-8 py-3 rounded-lg font-semibold transition">
              View All Products
            </button>
          </div>
        )}
      </div>

      <QuickViewModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};
