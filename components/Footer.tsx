import React from 'react';
import { CONTACT_DETAILS, GOOGLE_MAPS_EMBED_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-24 md:pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Contact Details */}
          <div className="flex flex-col h-full">
            <h3 className="text-white text-xl font-bold mb-6 flex items-center gap-2">
              <i className="fas fa-clinic-medical text-primary"></i>
              Dr. Diana Elviha
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <i className="fas fa-map-marker-alt text-primary mt-1"></i>
                <span>{CONTACT_DETAILS.address}</span>
              </li>
              <li className="flex items-center gap-4">
                <i className="fas fa-phone text-primary"></i>
                <a href={`tel:${CONTACT_DETAILS.phone.replace(/[^0-9]/g, '')}`} className="hover:text-white transition-colors">
                  {CONTACT_DETAILS.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <i className="fas fa-envelope text-primary"></i>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="hover:text-white transition-colors">
                  {CONTACT_DETAILS.email}
                </a>
              </li>
            </ul>

            <div className="mt-auto pt-8">
              <img
                src="/location-dr-diana-elviha.png"
                alt="Praktijk locatie"
                className="rounded-lg opacity-80 border border-slate-700 w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Opening Hours & Emergency */}
          <div className="flex flex-col h-full">
            <h3 className="text-white text-xl font-bold mb-6">Openingsuren</h3>
            <div className="mb-6">
              <table className="w-full text-sm text-slate-400">
                <tbody>
                  {CONTACT_DETAILS.hours.map((item, index) => (
                    <tr key={index} className="border-b border-slate-800 last:border-0">
                      <td className="py-2 pr-4 font-medium text-slate-300">{item.day}</td>
                      <td className="py-2 text-right">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 mt-auto">
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <i className="fas fa-ambulance text-red-500"></i>
                Noodgevallen
              </h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Huisarts van wacht:</span>
                  <a href="tel:011604060" className="text-white font-mono font-bold hover:text-primary">011/60.40.60</a>
                </div>
                <div className="flex justify-between">
                  <span>Levensbedreigend:</span>
                  <a href="tel:112" className="text-red-500 font-mono font-bold">112</a>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-64 lg:h-full min-h-[300px] rounded-xl overflow-hidden shadow-lg border border-slate-700">
            <iframe
              src={GOOGLE_MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Huisartsenpraktijk Dr. Diana Elviha. Alle rechten voorbehouden.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;