
import React, { useState } from 'react';

export const CaseStudies: React.FC = () => {
  const [downloading, setDownloading] = useState<number | null>(null);

  const handleDownload = (index: number) => {
    setDownloading(index);
    // Simulate download
    setTimeout(() => {
      setDownloading(null);
      alert('Case study download started. Thank you for your interest.');
    }, 1500);
  };

  const cases = [
    {
      title: 'Renew Power Portfolio Expansion',
      category: 'Renewable Energy',
      summary: 'Facilitating 400 acres of lease land acquisition and clearing 20 Wind locations in record time.',
      image: 'https://images.unsplash.com/photo-1466611653911-95282fc3656b?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Silpa Infratech Hub',
      category: 'Real Estate',
      summary: 'Due diligence and legal structuring for a 331-acre HMDA layout near Pharma SEZ.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
    },
    {
      title: 'Hydro Power CSR Initiative',
      category: 'Sustainability',
      summary: 'Legal orchestration of a 50 Crore CSR activity for hydro-power project erection.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-6 text-center">Notable Projects.</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          A track record of success in high-stakes legal liaison and property acquisition across major industrial projects.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {cases.map((item, i) => (
          <div key={i} className="bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-100 group flex flex-col">
            <div className="relative h-64 overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-slate-900">
                {item.category}
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 mb-8 text-sm leading-relaxed flex-grow">
                {item.summary}
              </p>
              <button 
                onClick={() => handleDownload(i)}
                disabled={downloading === i}
                className={`flex items-center text-slate-900 font-bold hover:text-slate-500 transition-colors group/btn ${downloading === i ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {downloading === i ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>Preparing PDF...</span>
                  </>
                ) : (
                  <>
                    <span>Download Case Study</span>
                    <svg className="w-5 h-5 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <button 
          onClick={() => window.scrollTo({ top: document.getElementById('expertise')?.offsetTop || 0, behavior: 'smooth' })}
          className="px-10 py-4 bg-slate-100 text-slate-900 rounded-full font-bold hover:bg-slate-200 transition-all"
        >
          View More Experience
        </button>
      </div>
    </div>
  );
};
