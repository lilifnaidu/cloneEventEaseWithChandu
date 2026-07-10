import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { services } from '../data';
import { UserType } from '../types';

interface NavigationProps {
  userType: UserType;
  setUserType: (type: UserType) => void;
  onNavigate?: (serviceTitle: string) => void;
  onGoHome?: () => void;
  onBookNow?: () => void;
  onDashboard?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ userType, setUserType, onNavigate, onGoHome, onBookNow, onDashboard }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const handleHomeClick = (e: React.MouseEvent) => {
    if (onGoHome) {
      e.preventDefault();
      onGoHome();
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo — clicking goes home */}
          <button
            onClick={onGoHome}
            className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
          >
            EventEase
          </button>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a
              href="#home"
              onClick={handleHomeClick}
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Home
            </a>
            
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center text-gray-700 hover:text-purple-600 transition-colors font-medium">
                Services <ChevronDown className="ml-1 w-4 h-4" />
              </button>

              <div
                className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50 transition-all duration-200 ${
                  isServicesOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
              >
                {services.map((service) => (
                  <button
                    key={service.title}
                    onClick={() => {
                      setIsServicesOpen(false);
                      if (onNavigate) {
                        onNavigate(service.title);
                      }
                    }}
                    className="flex items-center w-full px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="text-purple-600 mr-3">{service.icon}</div>
                    <span className="text-gray-700">{service.title}</span>
                  </button>
                ))}
              </div>
            </div>
            
            <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">About Us</a>
            <a href="#vision" className="text-gray-700 hover:text-purple-600 transition-colors font-medium">Our Vision</a>
          </div>

          {/* User Type Toggle & CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* User Type Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserType('customer')}
                className={`px-3 py-1 rounded-md text-sm transition-all ${
                  userType === 'customer'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                Customer
              </button>
              <button
                onClick={() => setUserType('vendor')}
                className={`px-3 py-1 rounded-md text-sm transition-all ${
                  userType === 'vendor'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                Vendor
              </button>
            </div>

            {/* Dynamic CTAs based on user type */}
            {userType === 'customer' ? (
              <>
                <button
                  onClick={onDashboard}
                  className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={onBookNow}
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Book Now
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onDashboard}
                  className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                >
                  Vendor Login
                </button>
                <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all">
                  Join as Vendor
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <a
                href="#home"
                onClick={(e) => { handleHomeClick(e); setIsMenuOpen(false); }}
                className="text-gray-700 font-medium"
              >
                Home
              </a>
              <a href="#services" className="text-gray-700 font-medium">Services</a>
              <a href="#about" className="text-gray-700 font-medium">About Us</a>
              <a href="#vision" className="text-gray-700 font-medium">Our Vision</a>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 px-4 py-2 text-purple-600 border border-purple-600 rounded-lg">
                  Login
                </button>
                <button
                  onClick={() => { if (userType === 'customer' && onBookNow) { onBookNow(); setIsMenuOpen(false); } }}
                  className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg"
                >
                  {userType === 'customer' ? 'Book Now' : 'Join as Vendor'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;