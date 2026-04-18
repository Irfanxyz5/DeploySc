'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Container, SectionTitle } from '@/components/ui';
import { TESTIMONIALS } from '@/constants';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export const TestimonialsSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  
  // Duplikasi data untuk efek seamless loop
  const duplicatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <Container>
        <SectionTitle 
          title="Kata Mereka" 
          subtitle="Apa yang pelanggan kami katakan tentang pengalaman mereka menggunakan layanan StoreBotz."
        />
      </Container>

      {/* Carousel Container */}
      <div 
        className="relative mt-12 flex"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          animate={isPaused ? { x: undefined } : { x: [0, -100 * TESTIMONIALS.length + '%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
          style={{ display: 'flex', width: 'fit-content' }}
        >
          {duplicatedTestimonials.map((item, i) => (
            <div 
              key={i} 
              className="px-4 w-[350px] md:w-[450px] flex-shrink-0 transition-all duration-300"
            >
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 h-full relative group hover:bg-blue-600 hover:border-blue-600 transition-all duration-500">
                <Quote className="absolute top-6 right-8 w-12 h-12 text-slate-200 group-hover:text-blue-500/20 transition-colors" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star 
                      key={idx} 
                      className={item.rating > idx ? "w-5 h-5 fill-yellow-400 text-yellow-400" : "w-5 h-5 text-slate-300"} 
                    />
                  ))}
                </div>

                <p className="text-slate-600 group-hover:text-white text-lg mb-8 leading-relaxed transition-colors">
                  &ldquo;{item.message}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white relative">
                    <Image 
                      src={item.avatar} 
                      alt={item.name} 
                      width={60} 
                      height={60} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 group-hover:text-white transition-colors">{item.name}</h4>
                    <p className="text-sm text-slate-500 group-hover:text-blue-100 transition-colors">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
