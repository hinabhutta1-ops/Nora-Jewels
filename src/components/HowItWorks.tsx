import React from 'react';
import { Search, ShoppingBag, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: Search,
      title: 'Choose a Collection',
      description: 'Browse our curated jewellery collections — from bridal sets to everyday elegance'
    },
    {
      icon: ShoppingBag,
      title: 'Place Your Order',
      description: 'Secure checkout with nationwide delivery. Free shipping over Rs. 3,000'
    },
    {
      icon: Sparkles,
      title: 'Wear & Shine',
      description: 'Enjoy your beautiful jewellery with easy returns and dedicated support'
    }
  ];

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#8B1538] mb-4">How Nora Works</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#8B1538] to-[#6B1028] text-white rounded-full mb-6">
                <step.icon className="w-10 h-10" />
              </div>
              <div className="text-4xl font-bold text-[#D4AF37] mb-4">{index + 1}</div>
              <h3 className="text-xl font-semibold text-[#2C2C2C] mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
