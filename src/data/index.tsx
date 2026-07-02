import { 
  Camera, 
  UtensilsCrossed, 
  Sparkles, 
  Building, 
  Heart 
} from 'lucide-react';
import { HeroSlide, Service, Testimonial } from '../types';

export const heroSlides: HeroSlide[] = [
  {
    image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Your Dream Wedding Awaits",
    subtitle: "From photographers to venues, we have everything for your special day",
    cta: "Explore Wedding Services"
  },
  {
    image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Corporate Events Made Simple",
    subtitle: "Professional event management for your business needs",
    cta: "Book Corporate Services"
  },
  {
    image: "https://images.pexels.com/photos/1405813/pexels-photo-1405813.jpeg?auto=compress&cs=tinysrgb&w=1200",
    title: "Celebrate Every Milestone",
    subtitle: "Birthday parties, anniversaries, and special celebrations",
    cta: "Plan Your Party"
  }
];

export const services: Service[] = [
  {
    icon: <Camera className="w-8 h-8" />,
    title: "Photography & Videography",
    description: "Capture precious moments with professional photographers and videographers",
    image: "https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=400",
    price: "Starting from ₹5,000"
  },
  {
    icon: <UtensilsCrossed className="w-8 h-8" />,
    title: "Catering",
    description: "Delicious cuisine for all your event needs",
    image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400",
    price: "Starting from ₹200/plate"
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Decoration",
    description: "Transform your venue with stunning decorations",
    image: "https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=400",
    price: "Starting from ₹10,000"
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: "Function Halls",
    description: "Premium venues for all types of events",
    image: "https://images.pexels.com/photos/587741/pexels-photo-587741.jpeg?auto=compress&cs=tinysrgb&w=400",
    price: "Starting from ₹15,000"
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Beauty Services",
    description: "Bridal makeup and beauty treatments",
    image: "https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=400",
    price: "Starting from ₹3,000"
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Others",
    description: "Additional services like DJ, sound systems, transportation, and more",
    image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400",
    price: "Starting from ₹2,000"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    event: "Wedding",
    rating: 5,
    comment: "EventEase made our wedding planning so smooth! The photographers and caterers were exceptional.",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    name: "Rajesh Kumar",
    event: "Corporate Event",
    rating: 5,
    comment: "Professional service for our company's annual meet. Everything was perfectly organized.",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    name: "Anita Patel",
    event: "Birthday Party",
    rating: 5,
    comment: "Amazing decoration and catering for my daughter's birthday. Highly recommended!",
    image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100"
  }
];