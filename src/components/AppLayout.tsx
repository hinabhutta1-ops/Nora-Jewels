import React from 'react';
import { ShopProvider } from '../context/ShopContext';
import { TopBar } from './TopBar';
import { Header } from './Header';
import { Hero } from './Hero';
import { TrustStrip } from './TrustStrip';
import { CategoryGrid } from './CategoryGrid';
import { BestSellers } from './BestSellers';
import { NewArrivals } from './NewArrivals';
import { BridalSpotlight } from './BridalSpotlight';
import { ProductGrid } from './ProductGrid';
import { HowItWorks } from './HowItWorks';
import { Reviews } from './Reviews';
import { Newsletter } from './Newsletter';
import { Footer } from './Footer';
import { allProducts } from '../data/allProducts';

const AppLayout: React.FC = () => {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-white">
        <TopBar />
        <Header />
        <Hero />
        <TrustStrip />
        <CategoryGrid />
        <BestSellers />
        <NewArrivals />
        <BridalSpotlight />
        <ProductGrid products={allProducts} title="All Products" />
        <HowItWorks />
        <Reviews />
        <Newsletter />
        <Footer />
      </div>
    </ShopProvider>
  );
};

export default AppLayout;
