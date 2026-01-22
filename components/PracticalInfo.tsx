import React from 'react';
import { PRACTICAL_INFO } from '../constants';

const PracticalInfo: React.FC = () => {
  return (
    <section id="info" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Praktische Info</h2>
          <p className="text-slate-500">Belangrijke informatie voor uw bezoek</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRACTICAL_INFO.map((info, index) => (
            <div key={index} className="bg-white border border-slate-100 rounded-2xl p-8 hover:bg-rose-50 transition-all duration-300 group">
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 bg-rose-50 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <i className={`fas ${info.icon} text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{info.title}</h3>
              <ul className="space-y-3">
                {info.content.map((item, i) => {
                  const text = typeof item === 'string' ? item : item.text;
                  const hideIcon = typeof item !== 'string' && item.hideIcon;

                  return (
                    <li key={i} className="flex items-start text-slate-600 text-sm md:text-base">
                      {!hideIcon && (
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3 flex-shrink-0"></i>
                      )}
                      <span className={hideIcon ? "" : ""}>{text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticalInfo;