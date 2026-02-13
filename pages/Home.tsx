import React, { useState } from "react";
import { ArrowRight, ShieldCheck, Truck, Gem, MapPin } from "lucide-react";
import { Product } from "../types";
import { ProductCard } from "../components/ProductComponents";

interface HomeProps {
  products: Product[];
  onNavigate: (view: any) => void;
  onViewDetails: (product: Product) => void;
  dict: any;
}

export const Home: React.FC<HomeProps> = ({
  products,
  onNavigate,
  onViewDetails,
  dict,
}) => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="pb-20 bg-white dark:bg-navy-950 overflow-hidden transition-colors">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[550px] sm:min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Animated Background Image */}
        <div className="absolute inset-0">
          <img
            src="/sharmand-logo.jpg"
            alt="Gold Background"
            className="w-full h-full object-cover animate-scale-slow"
          />
          <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/30"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <span className="inline-block py-1 px-3 border border-gold-500/50 text-gold-400 text-[10px] font-bold tracking-[0.3em] uppercase rounded-full mb-8 animate-fade-up">
              {dict.hero.subtitle}
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-white mb-6 sm:mb-8 leading-tight animate-fade-up delay-100">
              {dict.hero.title} <br />
              <span className="italic text-gold-400">
                {dict.hero.titleHighlight}
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-stone-300 mb-8 sm:mb-12 leading-relaxed max-w-2xl font-light animate-fade-up delay-200 px-2">
              {dict.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 animate-fade-up delay-300 w-full sm:w-auto px-4 sm:px-0">
              <button
                onClick={() => onNavigate("/catalog")}
                className="px-8 sm:px-10 py-3.5 sm:py-4 bg-gold-500 hover:bg-gold-600 text-navy-950 font-bold uppercase tracking-[0.15em] text-xs sm:text-sm rounded-sm transition-all hover:-translate-y-1 shadow-[0_0_30px_rgba(181,148,62,0.2)]"
              >
                {dict.hero.ctaCatalog}
              </button>

            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
          <span className="text-[10px] text-white uppercase tracking-widest mb-2">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Trust Indicators - Clean Row */}
      <section className="bg-white dark:bg-navy-900 py-8 sm:py-16 border-b border-gray-100 dark:border-navy-800 relative z-20 -mt-10 max-w-6xl mx-auto shadow-2xl shadow-gray-200/50 dark:shadow-none rounded-sm transition-colors mx-4 sm:mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100 dark:divide-navy-800 px-4">
          <div className="p-3 sm:p-4 group cursor-default">
            <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-4 text-gold-500 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm sm:text-lg font-serif font-medium text-navy-950 dark:text-white mb-1 sm:mb-2">
              {dict.features.warranty.title}
            </h3>
          </div>
          <div className="p-3 sm:p-4 group cursor-default">
            <Truck className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-4 text-gold-500 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm sm:text-lg font-serif font-medium text-navy-950 dark:text-white mb-1 sm:mb-2">
              {dict.features.delivery.title}
            </h3>
          </div>
          <div className="p-3 sm:p-4 group cursor-default">
            <Gem className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-4 text-gold-500 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm sm:text-lg font-serif font-medium text-navy-950 dark:text-white mb-1 sm:mb-2">
              {dict.features.quality.title}
            </h3>
          </div>
          <div className="p-3 sm:p-4 group cursor-default">
            <MapPin className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-4 text-gold-500 group-hover:scale-110 transition-transform" />
            <h3 className="text-sm sm:text-lg font-serif font-medium text-navy-950 dark:text-white mb-1 sm:mb-2">
              Center Naji, Azmi Street, Tripoli, Lebanon
            </h3>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
        <div className="text-center mb-8 sm:mb-16">
          <span className="text-gold-600 text-[10px] font-bold tracking-[0.3em] uppercase block mb-2 sm:mb-3">
            {dict.featured.title}
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-medium text-navy-950 dark:text-white mb-4 sm:mb-6">
            {dict.featured.subtitle}
          </h2>
          <div className="w-20 h-1 bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-8">
          {featuredProducts.map((product, idx) => (
            <div key={product._id || idx} className={`delay-${idx * 200}`}>
              <ProductCard
                product={product}
                onViewDetails={onViewDetails}
                dict={dict}
              />
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={() => onNavigate("/catalog")}
            className="inline-flex items-center text-navy-950 dark:text-white font-bold uppercase tracking-[0.2em] text-xs hover:text-gold-600 dark:hover:text-gold-400 transition-colors border-b border-navy-950 dark:border-white hover:border-gold-600 pb-1 group"
          >
            {dict.featured.viewAll}
            <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-2 transition-transform rtl:rotate-180" />
          </button>
        </div>
      </section>
    </div>
  );
};
