'use client';

import React from 'react';
import { Container, Button } from '@/components/ui';
import { CONTACT_INFO } from '@/constants';
import { Mail, Phone, MapPin, Send, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-1" />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10">
          <div>
            <h2 className="text-4xl font-bold mb-6">Butuh Bantuan atau Custom Project?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-lg">
              Tim kami siap membantu Anda mewujudkan kebutuhan teknologi bisnis Anda. Jangan ragu untuk menghubungi kami melalui saluran di bawah ini.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: 'WhatsApp', value: `+${CONTACT_INFO.phone}` },
                { icon: Mail, label: 'Email', value: CONTACT_INFO.email },
                { icon: MapPin, label: 'Lokasi', value: CONTACT_INFO.address },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-blue-400">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{item.label}</p>
                    <p className="text-lg font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Kirim Pesan Cepat</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Nama Anda" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
              <textarea 
                rows={4} 
                placeholder="Pesan Anda" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              ></textarea>
              <Button size="lg" className="w-full gap-2">
                <Send className="w-4 h-4" />
                Kirim Sekarang
              </Button>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-12 border-t border-white/5">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <ShoppingCart className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">StoreBotz</span>
          </div>

          <div className="flex gap-8 text-slate-400 text-sm font-medium">
            <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="#products" className="hover:text-blue-400 transition-colors">Products</a>
            <a href="#testimonials" className="hover:text-blue-400 transition-colors">Kata Mereka</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>

          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} StoreBotz. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};
