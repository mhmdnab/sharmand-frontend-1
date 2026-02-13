import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from '../components/ProductComponents';
import { Search, Sparkles } from 'lucide-react';

interface CatalogProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
  dict: any;
}

export const Catalog: React.FC<CatalogProps> = ({ products, onViewDetails, dict }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchSearch;
    });
  }, [searchTerm, products]);

  return (
    <div className="pt-20 sm:pt-24 pb-20 min-h-screen bg-white dark:bg-navy-950 transition-colors">
      <div className="bg-gray-50 dark:bg-black py-8 sm:py-12 mb-6 sm:mb-10 border-b border-gray-100 dark:border-white/5 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-2 sm:mb-4 text-navy-950 dark:text-white">{dict.catalog.title}</h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-300 max-w-2xl font-light">
            {dict.catalog.desc}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="bg-white dark:bg-navy-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-navy-800">
            <div className="relative">
              <input
                type="text"
                placeholder={dict.catalog.search}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-950 text-navy-900 dark:text-white rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 placeholder-gray-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="mb-4 text-gray-500 dark:text-gray-400 text-sm">
            {dict.catalog.showing} {filteredProducts.length} {dict.catalog.products}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onViewDetails={onViewDetails}
                  dict={dict}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-navy-900 p-12 text-center rounded-xl border border-gray-100 dark:border-navy-800">
              <p className="text-gray-500 dark:text-gray-400 text-lg">{dict.catalog.noResults}</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                }}
                className="mt-4 text-gold-600 hover:underline font-bold"
              >
                {dict.catalog.clearFilters}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
