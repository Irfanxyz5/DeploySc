import { Product, Testimonial, Stat } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Cloud Hosting Premium',
    description: 'Hosting super cepat dengan NVMe SSD dan Litespeed Web Server.',
    price: 50000,
    category: 'Hosting',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Script Bot WhatsApp V1',
    description: 'Script bot serbaguna dengan fitur auto-respond dan group management.',
    price: 75000,
    category: 'Script Botz',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Jasa Setup VPS',
    description: 'Instalasi OS, Panel (CyberPanel/aaPanel), dan optimasi keamanan VPS.',
    price: 100000,
    category: 'Jasa',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'VPS Linux Murah',
    description: 'VPS Resource tinggi dengan harga terjangkau untuk kebutuhan bot.',
    price: 150000,
    category: 'Hosting',
    image: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Script Bot Telegram',
    description: 'Bot Telegram untuk broadcast dan otomatisasi channel.',
    price: 45000,
    category: 'Script Botz',
    image: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '6',
    name: 'Jasa Pembuatan Web',
    description: 'Pembuatan website landing page, toko online, atau web portofolio.',
    price: 500000,
    category: 'Jasa',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmad Fauzi',
    role: 'Freelancer',
    message: 'Layanan hostingnya sangat stabil, uptime 99.9%. Sangat direkomendasikan!',
    avatar: 'https://i.pravatar.cc/150?u=ahmad',
    rating: 5,
  },
  {
    id: '2',
    name: 'Siti Aminah',
    role: 'Online Shop Owner',
    message: 'Script botnya sangat membantu pekerjaan saya sehari-hari. Fast respond ownernya.',
    avatar: 'https://i.pravatar.cc/150?u=siti',
    rating: 5,
  },
  {
    id: '3',
    name: 'Budi Santoso',
    role: 'Developer',
    message: 'Jasa setup VPS-nya sangat profesional, semua diatur dengan rapi dan aman.',
    avatar: 'https://i.pravatar.cc/150?u=budi',
    rating: 4,
  },
  {
    id: '4',
    name: 'Rina Wijaya',
    role: 'Social Media Specialist',
    message: 'Gak nyesel beli script bot di sini, fiturnya lengkap banget!',
    avatar: 'https://i.pravatar.cc/150?u=rina',
    rating: 5,
  },
];

export const STATS: Stat[] = [
  { label: 'Pengunjung Website', value: 12500, suffix: '+' },
  { label: 'Total Products', value: 50 },
  { label: 'Rating', value: 4.9, suffix: '/5' },
];

export const CONTACT_INFO = {
  phone: '6281234567890', // Ganti dengan nomor WhatsApp owner
  email: 'owner@example.com',
  address: 'Jakarta, Indonesia',
};
