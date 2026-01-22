import React, { useState } from 'react';
import Button from './Button';
import { EXTERNAL_BOOKING_URL, HERO_IMAGE_URL } from '../constants';

const Hero: React.FC = () => {
  const [imgSrc, setImgSrc] = useState(HERO_IMAGE_URL);

  // High quality professional fallback if the local file isn't found
  const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1559839734-2b71ea86b48e?auto=format&fit=crop&q=80&w=800";

  return (
    <section id="home" className="relative pt-24 md:pt-32 min-h-screen flex flex-col bg-gradient-to-br from-white via-rose-50 to-white overflow-hidden">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-0 left-0 -ml-20 -mt-20 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex-grow flex flex-col md:flex-row">

        {/* Left Column: Text Content - Centered Vertically */}
        <div className="w-full md:w-1/2 flex flex-col justify-center py-10 md:py-20 text-center md:text-left z-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6">
            Uw gezondheid, <br />
            <span className="text-primary">onze zorg</span> in Bocholt.
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto md:mx-0 mb-8">
            Huisartsenpraktijk Dr. Diana Elviha. Professionele medische begeleiding met een persoonlijke aanpak.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <Button href={EXTERNAL_BOOKING_URL} external className="w-full sm:w-auto">
              <i className="fas fa-calendar-check mr-2"></i>
              Maak een afspraak
            </Button>
            <Button variant="secondary" href="#contact" className="w-full sm:w-auto">
              <i className="fas fa-envelope mr-2"></i>
              Contacteer ons
            </Button>
          </div>
        </div>

        {/* Right Column: Hero Image - Anchored to Bottom */}
        <div className="w-full md:w-1/2 flex flex-col justify-end items-center md:items-end mt-auto relative z-20">
          <img
            src={imgSrc}
            alt="Dr. Diana Elviha"
            className="w-auto h-auto max-h-[500px] md:max-h-[700px] object-contain object-bottom"
            onError={() => {
              // Silently switch to fallback if local file is missing
              setImgSrc(FALLBACK_IMAGE);
            }}
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;