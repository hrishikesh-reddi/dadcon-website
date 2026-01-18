
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 pt-24 pb-12 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="mb-8">
              <span className="font-serif text-3xl font-bold text-slate-900">G. VENKAT RAM REDDY</span>
              <p className="text-slate-500 mt-2 text-sm uppercase tracking-widest font-semibold">Senior Legal Management & Strategic Advocate</p>
            </div>
            <p className="text-slate-600 max-w-sm mb-8 leading-relaxed">
              Protecting organizational interests through 24 years of deep legal expertise in real estate, power infrastructure, and revenue litigation.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-900 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-900 hover:text-white transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-slate-600 text-sm font-medium">
              <li><a href="#expertise" className="hover:text-slate-900 transition-colors">Areas of Expertise</a></li>
              <li><a href="#case-studies" className="hover:text-slate-900 transition-colors">Notable Case Studies</a></li>
              <li><a href="#insights" className="hover:text-slate-900 transition-colors">Legal Insights Blog</a></li>
              <li><a href="#consultation" className="hover:text-slate-900 transition-colors">Book a Consultation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Contact Information</h4>
            <ul className="space-y-4 text-slate-600 text-sm font-medium">
              <li className="flex items-start">
                <span className="mr-3">📍</span>
                <span>MyHome Mangala, Kondapur,<br/>Hyderabad, Telangana 500081</span>
              </li>
              <li className="flex items-center">
                <span className="mr-3">📧</span>
                <a href="mailto:nehareddy142@gmail.com" className="hover:text-slate-900">nehareddy142@gmail.com</a>
              </li>
              <li className="flex items-center">
                <span className="mr-3">📞</span>
                <span>+91 80747 27857</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs tracking-wide">
            © 2024 G. Venkat Ram Reddy. All rights reserved.
          </p>
          <div className="flex space-x-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
