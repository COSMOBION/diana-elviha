import React from 'react';
import { User, Users, Phone } from 'lucide-react';
import { EXTERNAL_BOOKING_URL, CONTACT_DETAILS } from '../constants';

const BookingSection: React.FC = () => {
    // Custom color from request
    const primaryColor = '#c6394c';

    return (
        <section className="py-16 md:py-24 text-slate-800" style={{ backgroundColor: '#fcf3f4' }}>
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-slate-800">
                        Afspraak maken (24/7)
                    </h2>

                    {/* Info Cards Row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {/* 1 Person */}
                        <div className="border border-slate-100 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
                                <User size={20} style={{ color: primaryColor }} />
                                Consultatie in de praktijk
                            </h3>
                            <div className="text-slate-600 space-y-2">
                                <p>1 persoon</p>
                                <p className="text-sm text-slate-400 font-medium">(15min)</p>
                            </div>
                        </div>

                        {/* 2 Persons */}
                        <div className="border border-slate-100 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
                                <Users size={20} style={{ color: primaryColor }} />
                                Consultatie in de praktijk
                            </h3>
                            <div className="text-slate-600 space-y-2">
                                <p>2 personen</p>
                                <p className="text-sm text-slate-400 font-medium">(30min)</p>
                            </div>
                        </div>

                        {/* Phone/Video */}
                        <div className="border border-slate-100 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">
                                <Phone size={20} style={{ color: primaryColor }} />
                                Telefoon / video
                            </h3>
                            <div className="text-slate-600 space-y-2">
                                <p className="text-sm">Dokter Diana Elviha neemt contact met u op op het afgesproken tijdstip.</p>
                                <p className="text-sm text-slate-400 font-medium">(15min)</p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <a
                            href={EXTERNAL_BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center px-8 py-6 text-xl font-bold rounded-xl shadow-md transform hover:-translate-y-0.5 transition-all duration-300 text-center text-white"
                            style={{ backgroundColor: primaryColor }}
                        >
                            <i className="fas fa-calendar-check mr-3"></i>
                            Online
                        </a>
                        <a
                            href={`tel:${CONTACT_DETAILS.phone.replace(/[^0-9+]/g, '')}`}
                            className="flex flex-col items-center justify-center px-8 py-4 rounded-xl shadow-md transform hover:-translate-y-0.5 transition-all duration-300 text-center bg-white border-2"
                            style={{ borderColor: primaryColor, color: primaryColor }}
                        >
                            <span className="text-xl font-bold flex items-center">
                                <i className="fas fa-phone mr-3"></i>
                                Telefonisch
                            </span>
                            <span className="text-sm opacity-90 mt-1">+32 496 51 99 09</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingSection;
