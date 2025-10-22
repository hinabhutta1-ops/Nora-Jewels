import React, { useState } from 'react';
import { X, Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  if (!product) return null;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-serif font-bold text-[#8B1538]">Quick View</h2>
          <button onClick={onClose} className="hover:text-[#8B1538] transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 grid md:grid-cols-2 gap-8">
          <div>
            <img src={product.image} alt={product.name} className="w-full rounded-lg" />
          </div>

          <div>
            <div className="text-sm text-gray-500 mb-2">{product.category}</div>
            <h3 className="text-3xl font-serif font-bold text-[#2C2C2C] mb-4">{product.name}</h3>

            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'}`} />
              ))}
              <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-[#8B1538]">Rs. {product.price.toLocaleString()}</span>
              {product.compareAtPrice && (
                <span className="text-xl text-gray-400 line-through">Rs. {product.compareAtPrice.toLocaleString()}</span>
              )}
            </div>

            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="space-y-4 mb-6">
              {product.occasion && <div className="flex gap-2"><span className="font-semibold">Occasion:</span><span>{product.occasion.join(', ')}</span></div>}
              {product.metalFinish && <div className="flex gap-2"><span className="font-semibold">Metal Finish:</span><span>{product.metalFinish}</span></div>}
              {product.stoneType && <div className="flex gap-2"><span className="font-semibold">Stone Type:</span><span>{product.stoneType}</span></div>}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 hover:bg-gray-100">−</button>
                <span className="px-4 py-2 border-x">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 hover:bg-gray-100">+</button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 bg-[#D4AF37] hover:bg-[#C49F27] text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button onClick={() => toggleWishlist(product)} className={`${isInWishlist(product.id) ? 'bg-[#8B1538] text-white' : 'bg-gray-100 text-[#8B1538]'} p-3 rounded-lg hover:scale-110 transition`}>
                <Heart className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="text-sm text-gray-600">
              <p className="mb-2">✓ Ships in 24-72 hours</p>
              <p>✓ Free delivery over Rs. 3,000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
