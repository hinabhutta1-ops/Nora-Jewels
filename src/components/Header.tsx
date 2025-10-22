import React, { useState } from 'react';
import { Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Header: React.FC = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const { cartCount, wishlist } = useShop();

  const categories = ['Earrings', 'Rings', 'Necklaces', 'Bridal Sets', 'Bangles', 'Choker / Rani Haar', 'Anklets', 'Matha Pati', 'Nose Rings', 'Accessories'];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button className="lg:hidden" onClick={() => setShowMenu(!showMenu)}>
            {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="text-2xl font-serif font-bold text-[#8B1538]">
            Nora <span className="text-[#D4AF37]">Jewels</span>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="hover:text-[#8B1538] transition">Home</a>
            <div className="relative group">
              <button className="hover:text-[#8B1538] transition">Shop ▾</button>
              <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg p-4 mt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="grid grid-cols-2 gap-2">
                  {categories.map(cat => (
                    <a key={cat} href="#" className="text-sm hover:text-[#8B1538] py-1">{cat}</a>
                  ))}
                </div>
              </div>
            </div>
            <a href="#bridal" className="hover:text-[#8B1538] transition">Bridal</a>
            <a href="#new" className="hover:text-[#8B1538] transition">New Arrivals</a>
            <a href="#reviews" className="hover:text-[#8B1538] transition">Reviews</a>
            <a href="#contact" className="hover:text-[#8B1538] transition">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={() => setShowSearch(!showSearch)} className="hover:text-[#8B1538] transition">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-[#8B1538] transition">
              <User className="w-5 h-5" />
            </button>
            <button className="hover:text-[#8B1538] transition relative">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{wishlist.length}</span>
              )}
            </button>
            <button className="hover:text-[#8B1538] transition relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#8B1538] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        {showSearch && (
          <div className="mt-4">
            <input type="text" placeholder="Search necklaces, rings, bridal sets..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#8B1538]" />
          </div>
        )}

        {showMenu && (
          <nav className="lg:hidden mt-4 flex flex-col gap-2 text-sm">
            <a href="#" className="py-2 hover:text-[#8B1538]">Home</a>
            <a href="#" className="py-2 hover:text-[#8B1538]">Shop</a>
            <a href="#bridal" className="py-2 hover:text-[#8B1538]">Bridal</a>
            <a href="#new" className="py-2 hover:text-[#8B1538]">New Arrivals</a>
            <a href="#reviews" className="py-2 hover:text-[#8B1538]">Reviews</a>
            <a href="#contact" className="py-2 hover:text-[#8B1538]">Contact</a>
          </nav>
        )}
      </div>
    </header>
  );
};
