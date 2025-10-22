import React from 'react';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">
      {product.compareAtPrice && (
        <div className="absolute top-2 left-2 bg-[#8B1538] text-white px-2 py-1 rounded text-xs font-semibold z-10">
          Save Rs. {product.compareAtPrice - product.price}
        </div>
      )}
      
      <div className="relative overflow-hidden aspect-square">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button onClick={() => toggleWishlist(product)} className={`${inWishlist ? 'bg-[#8B1538]' : 'bg-white'} ${inWishlist ? 'text-white' : 'text-[#8B1538]'} p-2 rounded-full hover:scale-110 transition`}>
            <Heart className="w-5 h-5" fill={inWishlist ? 'currentColor' : 'none'} />
          </button>
          {onQuickView && (
            <button onClick={() => onQuickView(product)} className="bg-white text-[#8B1538] p-2 rounded-full hover:scale-110 transition">
              <Eye className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="text-xs text-gray-500 mb-1">{product.category}</div>
        <h3 className="font-semibold text-[#2C2C2C] mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'}`} />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-[#8B1538]">Rs. {product.price.toLocaleString()}</span>
          {product.compareAtPrice && (
            <span className="text-sm text-gray-400 line-through">Rs. {product.compareAtPrice.toLocaleString()}</span>
          )}
        </div>

        <button onClick={() => addToCart(product)} className="w-full bg-[#D4AF37] hover:bg-[#C49F27] text-white py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
};
