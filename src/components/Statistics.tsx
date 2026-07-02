import React, { useState, useEffect } from 'react';
import { Counters } from '../types';

const Statistics: React.FC = () => {
  const [counters, setCounters] = useState<Counters>({
    events: 0,
    vendors: 0,
    customers: 0,
    cities: 0
  });

  useEffect(() => {
    const animateCounters = () => {
      const targets = { events: 500, vendors: 150, customers: 1200, cities: 25 };
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setCounters({
          events: Math.floor(targets.events * progress),
          vendors: Math.floor(targets.vendors * progress),
          customers: Math.floor(targets.customers * progress),
          cities: Math.floor(targets.cities * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    });

    const statsElement = document.getElementById('stats-section');
    if (statsElement) {
      observer.observe(statsElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats-section" className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          <div>
            <div className="text-4xl md:text-6xl font-bold mb-2">{counters.events}+</div>
            <div className="text-lg md:text-xl text-purple-100">Events Organized</div>
          </div>
          <div>
            <div className="text-4xl md:text-6xl font-bold mb-2">{counters.vendors}+</div>
            <div className="text-lg md:text-xl text-purple-100">Trusted Vendors</div>
          </div>
          <div>
            <div className="text-4xl md:text-6xl font-bold mb-2">{counters.customers}+</div>
            <div className="text-lg md:text-xl text-purple-100">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl md:text-6xl font-bold mb-2">{counters.cities}+</div>
            <div className="text-lg md:text-xl text-purple-100">Cities Covered</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;