import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceBanners from './components/ServiceBanners';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PhotographyServices from './components/PhotographyServices';
import { UserType } from './types';

function App() {
  const [userType, setUserType] = useState<UserType>('customer');
  const [currentPage, setCurrentPage] = useState<'home' | 'photography'>('home');

  if (currentPage === 'photography') {
    return (
      <div className="min-h-screen bg-white">
        <Navigation userType={userType} setUserType={setUserType} />
        <div className="pt-20">
          <PhotographyServices 
            userType={userType} 
            onBack={() => setCurrentPage('home')} 
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation userType={userType} setUserType={setUserType} />
      <Hero />
      <Services userType={userType} onNavigateToPhotography={() => setCurrentPage('photography')} />
      <ServiceBanners />
      <Statistics />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;