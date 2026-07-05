import React, { useState } from 'react';
import { services } from '../data';
import { UserType } from '../types';
import VendorSignup from './VendorSignup';

interface ServicesProps {
  userType: UserType;
  onNavigateToPhotography?: () => void;
  onNavigate?: (serviceTitle: string) => void;
}

const Services: React.FC<ServicesProps> = ({ userType, onNavigateToPhotography, onNavigate }) => {
  const [signupService, setSignupService] = useState<string | null>(null);

  const handleCardClick = (serviceTitle: string) => {
    // Vendors clicking the card itself → open signup
    if (userType === 'vendor') {
      setSignupService(serviceTitle);
      return;
    }
    // Customers → navigate to vendor profiles / photography page
    if (onNavigate) {
      onNavigate(serviceTitle);
    } else if (serviceTitle === 'Photography & Videography' && onNavigateToPhotography) {
      onNavigateToPhotography();
    }
  };

  const handleBookOfferClick = (e: React.MouseEvent, serviceTitle: string) => {
    e.stopPropagation();
    if (userType === 'vendor') {
      setSignupService(serviceTitle);
    } else {
      if (onNavigate) onNavigate(serviceTitle);
      else if (serviceTitle === 'Photography & Videography' && onNavigateToPhotography) onNavigateToPhotography();
    }
  };

  const handleLearnMoreClick = (e: React.MouseEvent, serviceTitle: string) => {
    e.stopPropagation();
    // Learn More always navigates to profiles/details for both roles
    if (onNavigate) onNavigate(serviceTitle);
    else if (serviceTitle === 'Photography & Videography' && onNavigateToPhotography) onNavigateToPhotography();
  };

  return (
    <>
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {userType === 'vendor'
                ? 'Select a service category to register and list your business on EventEase.'
                : 'From intimate gatherings to grand celebrations, we provide comprehensive event services to make your special moments unforgettable.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                onClick={() => handleCardClick(service.title)}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center mb-2">
                      {service.icon}
                      <span className="ml-2 font-semibold">{service.title}</span>
                    </div>
                    <p className="text-sm text-gray-200">{service.price}</p>
                  </div>

                  {/* Vendor badge overlay */}
                  {userType === 'vendor' && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full shadow">
                        List Your Service
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4">{service.description}</p>

                  <div className="flex gap-2">
                    <button
                      onClick={(e) => handleBookOfferClick(e, service.title)}
                      className={`flex-1 px-4 py-2 text-white rounded-lg transition-colors font-semibold ${
                        userType === 'vendor'
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                          : 'bg-purple-600 hover:bg-purple-700'
                      }`}
                    >
                      {userType === 'customer' ? 'Book Now' : 'Offer Service'}
                    </button>
                    <button
                      onClick={(e) => handleLearnMoreClick(e, service.title)}
                      className="px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vendor Signup Modal */}
      {signupService && (
        <VendorSignup
          serviceTitle={signupService}
          onClose={() => setSignupService(null)}
        />
      )}
    </>
  );
};

export default Services;