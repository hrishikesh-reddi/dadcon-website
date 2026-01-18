
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Companies } from './components/Companies';
import { Expertise } from './components/Expertise';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { BlogPreview } from './components/BlogPreview';
import { BookingCalendar } from './components/BookingCalendar';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-slate-800 selection:text-white bg-slate-50">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Companies />
        <section id="expertise" className="py-24 bg-white">
          <Expertise />
        </section>
        <section id="case-studies" className="py-24 bg-slate-50">
          <CaseStudies />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="insights" className="py-24 bg-slate-50">
          <BlogPreview />
        </section>
        <section id="consultation" className="py-24 bg-slate-900 text-white">
          <BookingCalendar />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
