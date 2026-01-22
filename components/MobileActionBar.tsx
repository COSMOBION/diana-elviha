import React from 'react';
import { EXTERNAL_BOOKING_URL, CONTACT_DETAILS } from '../constants';

const MobileActionBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-3 md:hidden block">
      <div className="flex gap-3">
        <a 
          href={`tel:${CONTACT_DETAILS.phone.replace(/[^0-9]/g, '')}`}
          className="flex-1 flex flex-col items-center justify-center bg-slate-100 text-slate-800 py-2.5 rounded-lg active:bg-slate-200 transition-colors"
        >
          <i className="fas fa-phone mb-1 text-lg"></i>
          <span className="text-xs font-bold">Bel ons</span>
        </a>
        <a 
          href={EXTERNAL_BOOKING_URL} 
          target="_blank" 
          rel="noreferrer"
          className="flex-[2] flex flex-col items-center justify-center bg-primary text-white py-2.5 rounded-lg active:bg-primary-dark transition-colors shadow-sm"
        >
          <i className="fas fa-calendar-alt mb-1 text-lg"></i>
          <span className="text-xs font-bold">Afspraak maken</span>
        </a>
      </div>
    </div>
  );
};

export default MobileActionBar;