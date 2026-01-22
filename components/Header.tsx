import React, { useState, useEffect } from 'react';
import { NAV_LINKS, EXTERNAL_BOOKING_URL } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-white py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col">
            <a href="#home" className="text-xl md:text-2xl font-bold text-accent-dark tracking-tight">
              Dr. Diana Elviha
            </a>
            <span className="text-xs md:text-sm font-medium text-primary uppercase tracking-wider">
              Huisarts
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-slate-600 hover:text-primary font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a 
              href={EXTERNAL_BOOKING_URL} 
              target="_blank" 
              rel="noreferrer"
              className="bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-sm"
            >
              MAAK EEN AFSPRAAK
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-700 focus:outline-none p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-t border-rose-100 shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col p-4 space-y-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                className="block text-slate-700 hover:text-primary font-medium text-lg py-1 border-b border-slate-100"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a 
              href={EXTERNAL_BOOKING_URL} 
              target="_blank" 
              rel="noreferrer"
              className="block w-full text-center bg-primary text-white py-3 rounded-lg font-bold"
              onClick={() => setIsOpen(false)}
            >
              MAAK EEN AFSPRAAK
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;