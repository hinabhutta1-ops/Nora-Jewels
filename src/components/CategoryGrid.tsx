import React from 'react';

const categories = [
  { name: 'Earrings', count: '150+ Designs', icon: '💎' },
  { name: 'Necklaces', count: '200+ Designs', icon: '📿' },
  { name: 'Bridal Sets', count: '80+ Sets', icon: '👰' },
  { name: 'Rings', count: '120+ Designs', icon: '💍' },
  { name: 'Bangles', count: '180+ Designs', icon: '⭕' },
  { name: 'Matha Pati', count: '60+ Designs', icon: '👑' }
];

export const CategoryGrid: React.FC = () => {
  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-[#8B1538] mb-12">Shop by Category</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <button
              key={category.name}
              className="group bg-gradient-to-br from-[#FFFFF0] to-white border-2 border-[#D4AF37] rounded-lg p-6 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-semibold text-[#2C2C2C] mb-1 group-hover:text-[#8B1538] transition">{category.name}</h3>
              <p className="text-xs text-gray-600">{category.count}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
