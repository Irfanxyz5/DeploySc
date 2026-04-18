export type Category = 'Hosting' | 'Script Botz' | 'Jasa';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  avatar: string;
  rating: number;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}
