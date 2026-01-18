
import React from 'react';

interface Review {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export const Testimonials: React.FC = () => {


  const reviews: Review[] = [
    {
      name: "Satwik Reddy",
      role: "Real Estate Developer",
      text: "G. Venkat Ram Reddy's grasp on revenue laws in Telangana is unparalleled. Before engaging him, our project was stuck in bureaucratic limbo for months. His proactive approach and deep network cleared 50+ acres of DTCP layout in record time. Truly a legal powerhouse.",
      avatar: "https://i.pravatar.cc/150?u=satwik"
    },
    {
      name: "Prachi Sharma",
      role: "Renewable Energy Executive",
      text: "Working with GVR during our solar project expansion was a game-changer. He didn't just provide legal advice; he strategized the entire land acquisition process. His ability to navigate complex litigation and liaison with revenue offices saved us from several high-risk scenarios.",
      avatar: "https://i.pravatar.cc/150?u=prachi"
    },
    {
      name: "Akash V.",
      role: "Corporate Counsel",
      text: "Highly professional and committed. His 24 years of experience shine through in how he handles complex property vetting. He ensured our systems and policies were airtight with no gap for legal issues. If you're serious about large-scale land projects, his counsel is worth every bit.",
      avatar: "https://i.pravatar.cc/150?u=akash"
    },
    {
      name: "Dhruvil Patel",
      role: "Infrastructure Lead",
      text: "When I first consulted with Mr. Reddy, I was concerned about the site acquisition for our 1000MW wind park. He not only identified the high-risk areas in our contracts but suggested exactly how to deal with them. He's more than an attorney; he's a strategic partner.",
      avatar: "https://i.pravatar.cc/150?u=dhruvil"
    },
    {
      name: "Padmesh J.",
      role: "Liaison Manager",
      text: "The way he appeared before the Joint Collector and CCLA office for our revenue matters was masterful. His knowledge of the Transfer of Property Act and Revenue Laws is deep. GVR doesn't just solve legal problems; he prevents them from arising in the first place.",
      avatar: "https://i.pravatar.cc/150?u=padmesh"
    },
    {
      name: "Nikhil K.",
      role: "Solar Project Aggregator",
      text: "I've seen many advocates, but Reddy's speed of execution is different. Within five months, we completed 400 acres of lease land for solar. His follow-up with registrars and mutation applications is relentless. A true asset to any senior management team.",
      avatar: "https://i.pravatar.cc/150?u=nikhil"
    }
  ];

  return (
    <div className="bg-slate-950 py-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-800 rounded-full blur-[128px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">Client Impressions.</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            A reputation built on twenty-four years of dedicated legal excellence and strategic impact.
          </p>
        </div>



        {/* Masonry Review Grid */}
        {/* Marquee Review Grid */}
        <div className="overflow-hidden relative -mx-6 md:-mx-12">
          <div className="flex animate-marquee items-stretch pointer-events-auto hover:[animation-play-state:paused]">
            {[...reviews, ...reviews].map((review, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[400px] mx-6 bg-slate-900/30 border border-slate-800 p-8 rounded-[2rem] hover:border-slate-600 transition-all duration-300 group hover:bg-slate-900/50 flex flex-col justify-between"
              >
                <p className="text-slate-300 leading-relaxed mb-8 text-[15px]">
                  {review.text}
                </p>
                <div className="flex items-center">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full mr-4 border border-slate-700 group-hover:border-blue-500 transition-colors"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-wide">{review.name}</h4>
                    <p className="text-slate-500 text-[11px] uppercase tracking-widest font-bold mt-0.5">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <a
            href="#consultation"
            className="inline-flex items-center px-10 py-4 rounded-full bg-white text-slate-950 font-bold hover:bg-slate-200 transition-all active:scale-95"
          >
            Schedule Your Strategy Session
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </a>
        </div>
      </div>
    </div>
  );
};
