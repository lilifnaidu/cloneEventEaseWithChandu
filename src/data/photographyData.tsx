import React from 'react';
import { Camera, Video, Heart, Star, Users, Crown } from 'lucide-react';
import { ReligionCategory, PhotographyService } from '../types';

export const religionCategories: ReligionCategory[] = [
  {
    id: 'hindu',
    name: 'Hindu Ceremonies',
    description: 'Traditional Hindu wedding and ceremony photography with deep understanding of rituals',
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600',
    services: ['Wedding Photography', 'Pre-wedding Shoots', 'Engagement Ceremony', 'Mehendi & Haldi'],
    traditions: ['Saat Phere', 'Kanyadaan', 'Sindoor Ceremony', 'Mangalsutra Ritual', 'Agni Parikrama']
  },
  {
    id: 'muslim',
    name: 'Islamic Ceremonies',
    description: 'Respectful documentation of Islamic wedding traditions and celebrations',
    image: 'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg?auto=compress&cs=tinysrgb&w=600',
    services: ['Nikah Ceremony', 'Walima Reception', 'Mehendi Function', 'Engagement Photography'],
    traditions: ['Nikah Signing', 'Ring Exchange', 'Dua Ceremony', 'Traditional Feast', 'Family Portraits']
  },
  {
    id: 'christian',
    name: 'Christian Weddings',
    description: 'Beautiful church and outdoor Christian wedding photography',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
    services: ['Church Ceremony', 'Reception Photography', 'Bridal Portraits', 'Couple Sessions'],
    traditions: ['Exchange of Vows', 'Ring Ceremony', 'First Kiss', 'Cake Cutting', 'First Dance']
  },
  {
    id: 'sikh',
    name: 'Sikh Ceremonies',
    description: 'Sacred Sikh wedding photography respecting Gurdwara traditions',
    image: 'https://images.pexels.com/photos/3014019/pexels-photo-3014019.jpeg?auto=compress&cs=tinysrgb&w=600',
    services: ['Anand Karaj', 'Gurdwara Ceremony', 'Reception Photography', 'Pre-wedding Shoots'],
    traditions: ['Laavan Ceremony', 'Ardaas', 'Guru Granth Sahib', 'Turban Ceremony', 'Langar']
  },
  {
    id: 'jain',
    name: 'Jain Ceremonies',
    description: 'Traditional Jain wedding photography with attention to religious customs',
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600',
    services: ['Wedding Ceremony', 'Engagement Photography', 'Religious Rituals', 'Family Portraits'],
    traditions: ['Puja Ceremony', 'Saptapadi', 'Mangal Phere', 'Tilak Ceremony', 'Blessing Rituals']
  },
  {
    id: 'buddhist',
    name: 'Buddhist Ceremonies',
    description: 'Peaceful Buddhist wedding and ceremony photography',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
    services: ['Buddhist Wedding', 'Blessing Ceremony', 'Meditation Sessions', 'Temple Photography'],
    traditions: ['Blessing Chants', 'Lotus Ceremony', 'Tea Ceremony', 'Merit Making', 'Prayer Rituals']
  }
];

export const photographyServices: PhotographyService[] = [
  {
    id: 'wedding-premium',
    title: 'Premium Wedding Package',
    description: 'Complete wedding day coverage with 2 photographers and videographer',
    price: '₹50,000 - ₹1,50,000',
    duration: '8-12 hours',
    includes: ['Pre-wedding shoot', '500+ edited photos', 'Highlight video', 'Online gallery', 'USB drive']
  },
  {
    id: 'ceremony-basic',
    title: 'Ceremony Photography',
    description: 'Essential ceremony coverage with professional editing',
    price: '₹25,000 - ₹75,000',
    duration: '4-6 hours',
    includes: ['300+ edited photos', 'Online gallery', 'Basic video highlights', 'USB drive']
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding Shoot',
    description: 'Romantic couple photography session at scenic locations',
    price: '₹15,000 - ₹40,000',
    duration: '2-4 hours',
    includes: ['100+ edited photos', 'Multiple locations', 'Costume changes', 'Online gallery']
  },
  {
    id: 'videography',
    title: 'Wedding Videography',
    description: 'Cinematic wedding films and highlight reels',
    price: '₹30,000 - ₹1,00,000',
    duration: 'Full day',
    includes: ['Highlight reel', 'Ceremony footage', 'Reception coverage', '4K quality', 'Drone shots']
  }
];