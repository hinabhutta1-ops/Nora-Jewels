import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  { name: 'Ayesha Khan', rating: 5, comment: 'Absolutely stunning bridal set! The quality is amazing and it looked perfect on my wedding day. Highly recommend Nora Jewels!', location: 'Lahore' },
  { name: 'Fatima Ali', rating: 5, comment: 'Beautiful earrings and fast delivery. The craftsmanship is excellent and the price is very reasonable. Will definitely order again!', location: 'Karachi' },
  { name: 'Sara Ahmed', rating: 5, comment: 'Love my new necklace! It\'s elegant and comfortable to wear. Customer service was also very helpful. Thank you Nora Jewels!', location: 'Islamabad' },
  { name: 'Zainab Hassan', rating: 5, comment: 'The matha patti is gorgeous! Exactly as shown in pictures. Great quality artificial jewellery at affordable prices.', location: 'Faisalabad' }
];

export const Reviews: React.FC = () => {
  return (
    <div id="reviews" className="py-16 px-4 bg-[#FFFFF0]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#8B1538] mb-4">What Clients Are Saying</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-4"></div>
          <p className="text-gray-600">Trusted by thousands of happy customers across Pakistan</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition">
              <Quote className="w-8 h-8 text-[#D4AF37] mb-4" />
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 text-sm">{review.comment}</p>
              <div className="border-t pt-4">
                <div className="font-semibold text-[#2C2C2C]">{review.name}</div>
                <div className="text-xs text-gray-500">{review.location}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-[#8B1538] hover:bg-[#6B1028] text-white px-8 py-3 rounded-lg font-semibold transition">
            Read More Reviews
          </button>
        </div>
      </div>
    </div>
  );
};
