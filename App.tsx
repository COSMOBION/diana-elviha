import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Services from './components/Services';
import PracticalInfo from './components/PracticalInfo';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';
import About from './components/About';

const App: React.FC = () => {
  const [page, setPage] = useState<'home' | 'about'>('home');

  // Helper to scroll to top when changing views
  const handlePageChange = (newPage: 'home' | 'about') => {
    setPage(newPage);
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex flex-col min-h-screen relative">
      <Header />

      <main className="flex-grow">
        {page === 'home' ? (
          <>
            <Hero />
            <Introduction onMoreClick={() => handlePageChange('about')} />
            <Services />
            <BookingSection />
            <PracticalInfo />
          </>
        ) : (
          <About onBack={() => handlePageChange('home')} />
        )}
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  );
};

export default App;