import React, { useState } from 'react';
import { ArrowLeft, Camera, Video, Heart, Star, Users, Crown, Check, MapPin, Clock, IndianRupee as Rupee } from 'lucide-react';
import { religionCategories, photographyServices } from '../data/photographyData';
import { UserType } from '../types';

interface PhotographyServicesProps {
  userType: UserType;
  onBack: () => void;
}

const PhotographyServices: React.FC<PhotographyServicesProps> = ({ userType, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="flex items-center text-purple-600 hover:text-purple-700 transition-colors mr-4"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Services
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Photography & Videography</h1>
              <p className="text-gray-600 mt-1">Professional photography services for all religious ceremonies</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Religion Categories */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Religious Tradition</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We specialize in photography for different religious ceremonies, understanding the unique traditions and sacred moments of each faith.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {religionCategories.map((category) => (
              <div
                key={category.id}
                className={`group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  selectedCategory === category.id ? 'ring-4 ring-purple-500' : ''
                }`}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                    <p className="text-sm text-gray-200">{category.services.length} Services Available</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Key Traditions Covered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.traditions.slice(0, 3).map((tradition) => (
                        <span
                          key={tradition}
                          className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                        >
                          {tradition}
                        </span>
                      ))}
                      {category.traditions.length > 3 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                          +{category.traditions.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                    {selectedCategory === category.id ? 'Selected' : 'Select This Tradition'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Category Details */}
        {selectedCategory && (
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {religionCategories.find(c => c.id === selectedCategory)?.name} Services
                </h3>
                <p className="text-gray-600">
                  Specialized photography packages designed for your religious traditions
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Services List */}
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Available Services:</h4>
                  <div className="space-y-3">
                    {religionCategories.find(c => c.id === selectedCategory)?.services.map((service) => (
                      <div key={service} className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <Camera className="w-5 h-5 text-purple-600 mr-3" />
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Traditions Covered */}
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">Traditions We Capture:</h4>
                  <div className="space-y-3">
                    {religionCategories.find(c => c.id === selectedCategory)?.traditions.map((tradition) => (
                      <div key={tradition} className="flex items-center p-3 bg-purple-50 rounded-lg">
                        <Heart className="w-5 h-5 text-purple-600 mr-3" />
                        <span className="text-gray-700">{tradition}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Photography Packages */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Photography Packages</h2>
            <p className="text-xl text-gray-600">
              Choose the perfect package for your special day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {photographyServices.map((service) => (
              <div
                key={service.id}
                className={`bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 ${
                  selectedService === service.id ? 'ring-4 ring-purple-500' : ''
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-purple-100 rounded-lg mr-4">
                    {service.id.includes('video') ? (
                      <Video className="w-8 h-8 text-purple-600" />
                    ) : (
                      <Camera className="w-8 h-8 text-purple-600" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                    <p className="text-purple-600 font-semibold">{service.price}</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="flex items-center mb-6 text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="mr-4">{service.duration}</span>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Package Includes:</h4>
                  <div className="space-y-2">
                    {service.includes.map((item) => (
                      <div key={item} className="flex items-center">
                        <Check className="w-4 h-4 text-green-500 mr-2" />
                        <span className="text-gray-600 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    {userType === 'customer' ? 'Book Now' : 'Offer This Service'}
                  </button>
                  <button className="px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Capture Your Special Moments?</h2>
            <p className="text-xl mb-8 text-white/90">
              Our experienced photographers understand the significance of your religious ceremonies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-purple-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Free Quote
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
                View Portfolio
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PhotographyServices;