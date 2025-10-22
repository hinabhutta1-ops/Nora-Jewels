import React from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C2C2C] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-[#D4AF37] mb-4">Nora Jewels</h3>
            <p className="text-gray-300 text-sm mb-4">Elegant artificial jewellery for every moment — handcrafted charm, modern shine.</p>
            <div className="flex gap-3">
              <a href="#" className="bg-[#8B1538] hover:bg-[#D4AF37] p-2 rounded-full transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-[#8B1538] hover:bg-[#D4AF37] p-2 rounded-full transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#D4AF37]">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Earrings</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Necklaces</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Bridal Sets</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Rings</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Bangles</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Matha Pati</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4 text-[#D4AF37]">Customer Care</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Shipping & Returns</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Track Order</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">FAQ</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#D4AF37] transition">Terms of Service</a></li>
            </ul>
          </div>

          <div id="contact">
            <h4 className="font-semibold text-lg mb-4 text-[#D4AF37]">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="text-gray-300">Nora Jewels<br/>Satellite Town, Gujranwala<br/>Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+923001234567" className="text-gray-300 hover:text-[#D4AF37] transition">+92-300-XXX-XXXX</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:support@nora-jewels.pk" className="text-gray-300 hover:text-[#D4AF37] transition">support@nora-jewels.pk</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-sm text-gray-400 mb-4">Payment Methods: Cash on Delivery • Bank Transfer • JazzCash • Easypaisa</p>
          <p className="text-sm text-gray-400">&copy; 2025 Nora Jewels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
