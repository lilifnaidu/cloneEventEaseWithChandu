import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceBanners from './components/ServiceBanners';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import VendorProfiles from './components/VendorProfiles';
import VendorDetail from './components/VendorDetail';
import { VendorProfile } from './data/vendorData';
import { UserType } from './types';

type Page = 'home' | 'vendors' | 'vendor-detail';

function App() {
  const [userType, setUserType] = useState<UserType>('customer');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedVendor, setSelectedVendor] = useState<VendorProfile | null>(null);

  const handleNavigate = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setCurrentPage('vendors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProfile = (vendor: VendorProfile) => {
    setSelectedVendor(vendor);
    setCurrentPage('vendor-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (currentPage === 'vendor-detail') {
      setCurrentPage('vendors');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navProps = {
    userType,
    setUserType,
    onNavigate: handleNavigate,
    onGoHome: handleGoHome,
  };

  if (currentPage === 'vendor-detail' && selectedVendor) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation {...navProps} />
        <div className="pt-20">
          <VendorDetail
            vendor={selectedVendor}
            serviceTitle={selectedService}
            userType={userType}
            onBack={handleBack}
          />
        </div>
      </div>
    );
  }

  if (currentPage === 'vendors') {
    return (
      <div className="min-h-screen bg-white">
        <Navigation {...navProps} />
        <div className="pt-20">
          <VendorProfiles
            serviceTitle={selectedService}
            userType={userType}
            onBack={handleBack}
            onViewProfile={handleViewProfile}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation {...navProps} />
      <Hero />
      <Services
        userType={userType}
        onNavigateToPhotography={() => handleNavigate('Photography & Videography')}
        onNavigate={handleNavigate}
      />
      <ServiceBanners />
      <Statistics />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;