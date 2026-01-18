
import React from 'react';

export const Companies: React.FC = () => {
  const companiesRow1 = [
    "ReNew Power", "Silpa Infratech", "Astro Techno", "Karvy Solar", "Enrich Energy",
    "Suzlon", "Jindal Aluminum", "Krishnah Hydro", "Hiranandani", "Vision Meadows"
  ];

  const companiesRow2 = [
    "A.Keshava Reddy Law", "Renewable Energy", "Real Estate Hub", "Hydro Projects",
    "Property Law Experts", "Power Infrastructure", "Revenue Solutions", "Strategic Liaison",
    "Legal Management", "Corporate Compliance"
  ];

  return (
    <section className="bg-slate-950 py-20 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50"></div>

      <div className="container mx-auto px-6 mb-12 relative z-10">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mb-4">Strategic Impact Across Industries</h2>
          <p className="text-white text-2xl md:text-3xl font-serif">Trusted by Leading Organizations</p>
        </div>
      </div>

      <div className="space-y-12 pause-on-hover">
        {/* Row 1 */}
        <div className="flex overflow-hidden relative">
          <div className="flex animate-marquee whitespace-nowrap items-center">
            {[
              { name: "MEIL", logo: "/meil.png" },
              { name: "ReNew Power", logo: "/renew.svg" },
              { name: "Hiranandani", logo: "/hiranandani.png" },
              { name: "Suzlon", logo: "/suzlon.png" },
              { name: "Jindal Aluminum", logo: "/jindal.png" }
            ].map((company, i) => (
              <div
                key={i}
                className="mx-12 w-48 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
            {[
              { name: "MEIL", logo: "/meil.png" },
              { name: "ReNew Power", logo: "/renew.svg" },
              { name: "Hiranandani", logo: "/hiranandani.png" },
              { name: "Suzlon", logo: "/suzlon.png" },
              { name: "Jindal Aluminum", logo: "/jindal.png" }
            ].map((company, i) => (
              <div
                key={`dup-${i}`}
                className="mx-12 w-48 h-24 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Gradients for Sides */}
      <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>
    </section>
  );
};
