import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              EventEase
            </div>
            <p className="text-gray-300 mb-6">
              Making every celebration memorable with our comprehensive event management services.
            </p>
            
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-6 h-6 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* For Customers */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-purple-400">For Customers</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Browse Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Book Now</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">My Bookings</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Payment History</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Support</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* For Vendors */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-pink-400">For Vendors</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Join as Vendor</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Vendor Dashboard</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Manage Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Orders Received</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Earnings</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Vendor Support</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-purple-400" />
                <span className="text-gray-300">+91 9876543210</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-purple-400" />
                <span className="text-gray-300">support@eventeease.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-purple-400" />
                <span className="text-gray-300">Bangalore, Karnataka, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 EventEase. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;