import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Create Your Perfect Event?
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Join thousands of satisfied customers who made their events memorable with EventEase.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-purple-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Planning Now
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg text-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors">
            Become a Partner
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;