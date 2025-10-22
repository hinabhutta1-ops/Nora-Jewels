import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
export const TopBar: React.FC = () => {
  return <div className="bg-gradient-to-r from-[#8B1538] to-[#6B1028] text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm gap-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>Nora Jewels — Satellite Town, Gujranwala</span>
          </div>
        </div>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <a href="tel:+923001234567" className="flex items-center gap-1 hover:text-[#D4AF37] transition">
            <Phone className="w-3 h-3" />
            <span>+92-3030479174</span>
          </a>
          <a href="mailto:support@nora-jewels.pk" className="flex items-center gap-1 hover:text-[#D4AF37] transition">
            <Mail className="w-3 h-3" />
            <span>support@nora-jewels.pk</span>
          </a>
          <span className="hidden md:inline">Worldwide shipping • Free delivery over Rs. 3,000</span>
        </div>
      </div>
    </div>;
};