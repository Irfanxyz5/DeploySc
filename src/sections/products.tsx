'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Container, SectionTitle, Button } from '@/components/ui';
import { PRODUCTS, CONTACT_INFO } from '@/constants';
import { Category } from '@/types';
import { cn, formatPrice } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const CATEGORIES: (Category | 'All')[] = ['All', 'Hosting', 'Script Botz', 'Jasa'];

export const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleBuy = (productName: string) => {
    const message = encodeURIComponent(`Halo Owner StoreBotz, saya ingin membeli produk: ${productName}. Bisa bantu prosesnya?`);
    window.open(`https://wa.me/${CONTACT_INFO.phone}?text=${message}`, '_blank');
  };

  return (
    <section id="products" className="py-24 bg-slate-50">
      <Container>
        <SectionTitle 
          title="Koleksi Produk Terbaik" 
          subtitle="Pilih kategori produk yang Anda butuhkan dan dapatkan kualitas terbaik dengan harga yang kompetitif."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-6 py-2.5 rounded-full text-sm font-semibold transition-all',
                activeCategory === cat 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Product Image */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div className="text-2xl font-black text-slate-900">
                      {formatPrice(product.price)}
                    </div>
                    <Button 
                      onClick={() => handleBuy(product.name)}
                      size="sm" 
                      className="gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Beli
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
};
