import React from 'react';
import { Heart, Users, Sparkles } from 'lucide-react';

const ServiceBanners: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Customer Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-pink-600 to-red-500 p-8 text-white">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <div className="flex items-center mb-4">
                <Heart className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">For Event Planners</h3>
              </div>
              <p className="text-lg mb-6 text-white/90">
                Planning your dream event? Browse our curated selection of top-rated vendors 
                and book everything you need in one place.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="px-6 py-3 bg-white text-purple-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                  Browse Services
                </button>
                <button className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-purple-600 transition-colors">
                  Get Free Quote
                </button>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full" />
          </div>

          {/* Vendor Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 p-8 text-white">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">For Service Providers</h3>
              </div>
              <p className="text-lg mb-6 text-white/90">
                Join our network of trusted vendors and grow your business. 
                Connect with customers and manage bookings effortlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="px-6 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
                  Join as Vendor
                </button>
                <button className="px-6 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-emerald-600 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full" />
          </div>
        </div>

        {/* Full-width promotional banner */}
        <div className="mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-12 text-center text-white">
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 max-w-4xl mx-auto">
            <Sparkles className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Make Every Celebration Extraordinary
            </h2>
            <p className="text-xl mb-8 text-white/90">
              From intimate gatherings to grand celebrations, EventEase brings together 
              the best vendors to make your special moments unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-purple-600 rounded-xl text-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105">
                Start Planning Today
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl text-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
                View Success Stories
              </button>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-8 left-8 w-24 h-24 bg-white/10 rounded-full" />
          <div className="absolute bottom-8 right-8 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute top-1/2 left-12 w-16 h-16 bg-yellow-300/20 rounded-full" />
          <div className="absolute top-1/4 right-16 w-20 h-20 bg-pink-300/20 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default ServiceBanners;