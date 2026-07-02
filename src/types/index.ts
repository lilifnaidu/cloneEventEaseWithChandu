export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  cta: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
  price: string;
}

export interface Testimonial {
  name: string;
  event: string;
  rating: number;
  comment: string;
  image: string;
}

export interface Counters {
  events: number;
  vendors: number;
  customers: number;
  cities: number;
}

export type UserType = 'customer' | 'vendor';

export interface ReligionCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  services: string[];
  traditions: string[];
}

export interface PhotographyService {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  includes: string[];
}