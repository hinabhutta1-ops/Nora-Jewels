import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://d64gsuwffb70l.cloudfront.net/68f8b68bf24e6d2a744c9924_1761130174369_e796ccda.webp',
    title: 'Elegant Artificial Jewellery',
    subtitle: 'Shine Without Compromise',
    description: 'Nora Jewels from Satellite Town, Gujranwala — bridal sets, everyday pieces & curated collections',
    cta1: 'Shop Bridal Sets',
    cta2: 'Shop Best Sellers'
  },
  {
    image: 'https://d64gsuwffb70l.cloudfront.net/68f8b68bf24e6d2a744c9924_1761130175194_c7c9572a.webp',
    title: 'Trending Best Sellers',
    subtitle: 'Discover Our Most Loved Pieces',
    description: 'Handcrafted charm with modern shine for every special moment',
    cta1: 'Explore Collection',
    cta2: 'View All'
  },
  {
    image: 'https://d64gsuwffb70l.cloudfront.net/68f8b68bf24e6d2a744c9924_1761130175912_8746ca5e.webp',
    title: 'Free Delivery Over Rs. 3,000',
    subtitle: 'Shop with Confidence',
    description: '14-day returns • Quality guaranteed • Award-winning brand',
    cta1: 'Start Shopping',
    cta2: 'Learn More'
  }
];

export const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((current + 1) % slides.length);
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[500px] md:h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? 'opacity-100' : 'opacity-0'}`}
          style={{ backgroundImage: `url(${slide.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40" />
          <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center items-center text-center text-white">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">{slide.title}</h1>
            <h2 className="text-2xl md:text-3xl font-light mb-4">{slide.subtitle}</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl">{slide.description}</p>
            <div className="flex gap-4 flex-wrap justify-center">
              <button className="bg-[#D4AF37] hover:bg-[#C49F27] text-white px-8 py-3 rounded-lg font-semibold transition">{slide.cta1}</button>
              <button className="bg-white hover:bg-gray-100 text-[#8B1538] px-8 py-3 rounded-lg font-semibold transition">{slide.cta2}</button>
            </div>
          </div>
        </div>
      ))}
      
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 transition">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 rounded-full p-2 transition">
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${index === current ? 'bg-white' : 'bg-white bg-opacity-50'}`}
          />
        ))}
      </div>
    </div>
  );
};
