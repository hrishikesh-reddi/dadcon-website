
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 bg-gradient-to-br from-slate-50 to-slate-200">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-block px-4 py-1.5 mb-6 bg-slate-200 text-slate-800 rounded-full text-xs font-bold tracking-widest uppercase">
            Senior Advocate | 24+ Years Experience
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
            Strategic Legal Counsel for <span className="text-slate-600">Complex Landscapes.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
            Leading specialist in Real Estate permissions, Power Infrastructure, and Revenue Laws across Telangana, Andhra Pradesh, and Karnataka.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#consultation" className="px-8 py-4 bg-slate-900 text-white rounded-xl font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all flex items-center justify-center">
              Schedule Appointment
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
            <a href="#expertise" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center">
              Explore Services
            </a>
          </div>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-slate-900/5 rounded-[2rem] transform rotate-3 group-hover:rotate-6 transition-transform"></div>
          <img 
            src="/justice_blindfolded.png" 
            alt="Blindfolded Justice Symbol" 
            className="relative rounded-[2rem] shadow-2xl object-cover w-full h-[600px] transform -rotate-3 group-hover:rotate-0 transition-transform duration-500"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[240px]">
            <p className="text-sm font-medium text-slate-500 italic">
              "Providing proactive legal solutions to protect organizational interests and drive growth."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
