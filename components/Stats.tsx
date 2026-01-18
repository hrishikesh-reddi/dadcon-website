
import React from 'react';

export const Stats: React.FC = () => {
  const stats = [
    { label: 'Years Experience', value: '24+' },
    { label: 'Land Acquired', value: '5000+ Acres' },
    { label: 'Power Projects', value: '1000+ MW' },
    { label: 'Realty Projects', value: '1500+ Acres' },
  ];

  return (
    <div className="bg-slate-900 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
