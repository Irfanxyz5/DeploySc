import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'StoreBotz | Solusi Hosting & Script Digital Terpercaya',
  description: 'Penyedia layanan Hosting Premium, Script Bot WhatsApp, dan Jasa IT profesional dengan harga terjangkau dan kualitas terbaik.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={jakarta.className}>{children}</body>
    </html>
  );
}
