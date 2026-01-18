
import React, { useState } from 'react';

export const BlogPreview: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const posts = [
    {
      date: 'Oct 24, 2024',
      title: 'Navigating New Property Mutation Guidelines in Telangana',
      excerpt: 'A deep dive into recent changes in state revenue laws and how they impact developers.',
      content: 'The recent updates to the Dharani portal and mutation processes in Telangana have significant implications for commercial developers. Understanding the nuances of "Non-Agricultural Land Assessment" (NALA) and the sequence of subdivision recording is critical for avoiding litigation during project lifecycles. G. Venkat Ram Reddy breaks down the key procedural changes that can expedite your project clearances...',
      category: 'Legal Insight'
    },
    {
      date: 'Sep 12, 2024',
      title: 'The Future of Land Acquisition for Renewable Power',
      excerpt: 'Key strategies for efficient site acquisition while minimizing litigation risk.',
      content: 'Site acquisition remains the single biggest bottleneck in commissioning wind and solar plants. Drawing from 24 years of experience, this article outlines the "Strategic Proactive Model" for land clearance, focusing on early due diligence and robust liaison with local revenue authorities to ensure seamless title transfer...',
      category: 'Power Projects'
    },
    {
      date: 'Aug 05, 2024',
      title: 'Due Diligence Checklist for Large Scale Realty',
      excerpt: 'Essential steps every corporate entity must take before property purchase.',
      content: 'A comprehensive property title search goes beyond simple link documents. For large layouts (HMDA/DTCP), it requires verified checking of prohibited lands, encumbrance certificates over 33 years, and alignment with existing master plans. This checklist provides a foundational guide for corporate legal teams to safeguard organizational assets...',
      category: 'Real Estate'
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="font-serif text-4xl font-bold text-slate-900 mb-4">Legal Insights.</h2>
          <p className="text-slate-600">Thought leadership on the latest laws affecting property and industry.</p>
        </div>
        <button 
          onClick={() => alert('This will navigate to the full Insights Portal.')}
          className="hidden md:block px-6 py-2.5 border border-slate-300 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all active:scale-95"
        >
          Explore Full Blog
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <div key={i} className="flex flex-col h-full bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{post.category}</span>
            <h3 
              onClick={() => setSelectedPost(post)}
              className="text-xl font-bold text-slate-900 mb-4 leading-tight group-hover:text-slate-600 cursor-pointer transition-colors"
            >
              {post.title}
            </h3>
            <p className="text-slate-600 text-sm mb-8 flex-grow leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
              <span className="text-xs text-slate-400">{post.date}</span>
              <button 
                onClick={() => setSelectedPost(post)}
                className="text-slate-900 font-bold text-sm hover:translate-x-1 transition-transform"
              >
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Article Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            onClick={() => setSelectedPost(null)}
          ></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{selectedPost.category}</span>
                <p className="text-xs text-slate-500 mt-1">{selectedPost.date}</p>
              </div>
              <button onClick={() => setSelectedPost(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-10 overflow-y-auto">
              <h2 className="font-serif text-3xl font-bold text-slate-900 mb-8 leading-tight">{selectedPost.title}</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  {selectedPost.content}
                </p>
                <p className="text-slate-600 leading-relaxed">
                  To learn more about how these developments impact your specific project or to schedule a professional consultation regarding state revenue laws, please use our booking calendar.
                </p>
              </div>
            </div>
            <div className="p-8 bg-slate-50 border-t border-slate-100 text-center">
              <button 
                onClick={() => { setSelectedPost(null); window.location.hash = 'consultation'; }}
                className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-all"
              >
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
