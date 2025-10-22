import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <div className="py-16 px-4 bg-gradient-to-r from-[#8B1538] to-[#6B1028] text-white">
      <div className="max-w-4xl mx-auto text-center">
        <Mail className="w-16 h-16 mx-auto mb-6 text-[#D4AF37]" />
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Join Nora Club — Get 10% Off Your First Order</h2>
        <p className="text-xl mb-8 text-[#FFFFF0]">Exclusive previews, style tips & early access to sales</p>

        {subscribed ? (
          <div className="bg-white text-[#8B1538] rounded-lg p-6 inline-flex items-center gap-3">
            <Check className="w-6 h-6" />
            <span className="font-semibold">Thank you for subscribing!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                required
              />
              <button type="submit" className="bg-[#D4AF37] hover:bg-[#C49F27] px-8 py-3 rounded-lg font-semibold transition">
                Subscribe
              </button>
            </div>
            <p className="text-xs mt-4 text-[#FFFFF0]">We respect your inbox. Unsubscribe anytime.</p>
          </form>
        )}
      </div>
    </div>
  );
};
