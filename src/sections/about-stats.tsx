'use client';

import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { STATS } from '@/constants';
import { motion } from 'framer-motion';

export const StatsSection = () => {
  return (
    <section className="py-20 bg-blue-600">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-5xl font-extrabold text-white mb-2 flex items-center">
                <span>{stat.value.toLocaleString()}</span>
                {stat.suffix && <span className="ml-1">{stat.suffix}</span>}
              </div>
              <p className="text-blue-100 font-medium text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                alt="Tentang Kami"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]">
              <div className="text-blue-600 font-bold text-3xl mb-1">100%</div>
              <p className="text-slate-600 text-sm font-medium">Kepuasan Pelanggan Adalah Prioritas</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-blue-600 font-bold uppercase tracking-wider text-sm mb-4">Tentang Toko Kami</h3>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Penyedia Layanan Digital Modern untuk Masa Depan Bisnis Anda
            </h2>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>
                Berawal dari semangat untuk memberikan solusi teknologi yang terjangkau namun berkualitas tinggi, kami hadir dengan berbagai layanan mulai dari Hosting hingga pembuatan Script kustom.
              </p>
              <p>
                Kami percaya bahwa setiap bisnis, sekecil apapun, berhak mendapatkan dukungan teknologi terbaik untuk tumbuh dan berkembang di era digital ini.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {['Server Uptime 99.9%', 'Support Teknis 24/7', 'Produk Original & Bergaransi'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
