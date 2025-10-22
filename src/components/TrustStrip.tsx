import React from 'react';
import { Truck, RotateCcw, Shield, Award } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const features = [
    { icon: Truck, text: 'Free delivery over Rs. 3,000', subtext: 'Nationwide shipping' },
    { icon: RotateCcw, text: '14-Day Returns', subtext: 'Easy returns policy' },
    { icon: Shield, text: 'Quality Guaranteed', subtext: 'Premium materials' },
    { icon: Award, text: 'Award-winning brand', subtext: 'Trusted by thousands' }
  ];

  return (
    <div className="bg-[#FFFFF0] py-8 px-4 border-y border-[#D4AF37]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-4 justify-center text-center sm:text-left">
            <feature.icon className="w-10 h-10 text-[#8B1538] flex-shrink-0" />
            <div>
              <div className="font-semibold text-[#2C2C2C]">{feature.text}</div>
              <div className="text-sm text-gray-600">{feature.subtext}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
