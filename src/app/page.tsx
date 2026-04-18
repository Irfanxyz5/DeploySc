import { Navbar } from '@/components/navbar';
import { Hero } from '@/sections/hero';
import { StatsSection, AboutSection } from '@/sections/about-stats';
import { ProductsSection } from '@/sections/products';
import { TestimonialsSection } from '@/sections/testimonials';
import { ContactSection, Footer } from '@/sections/contact-footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <StatsSection />
      <AboutSection />
      <ProductsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
