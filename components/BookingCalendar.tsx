
import React, { useState } from 'react';
import { supabase } from '../supabase';

type BookingStep = 'datetime' | 'contact' | 'success';

export const BookingCalendar: React.FC = () => {
  const [step, setStep] = useState<BookingStep>('datetime');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', topic: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generate next 14 days
  const today = new Date();
  const calendarDays = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      date: d.getDate(),
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      iso: d.toISOString().split('T')[0], // YYYY-MM-DD
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      fullDate: d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };
  });

  const currentMonthYear = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const times = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM', '06:00 PM'];



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('bookings')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            topic: formData.topic,
            date: selectedDate,
            time: selectedTime,
          },
        ]);

      if (error) {
        throw error;
      }

      setStep('success');
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('Failed to schedule appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep('datetime');
    setSelectedDate(null);
    setSelectedTime(null);
    setFormData({ name: '', email: '', phone: '', topic: '' });
  };

  return (
    <div className="container mx-auto px-6">
      <div className="max-w-5xl mx-auto bg-slate-800 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-slate-700 min-h-[600px]">
        {/* Left Side Info Panel */}
        <div className="p-12 md:w-2/5 bg-slate-900 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-4xl font-bold text-white mb-6">Expert Consultation.</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Secure a strategic session to discuss your legal requirements, property due diligence, or project liaison.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 border border-slate-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <p className="text-white font-bold">Duration</p>
                  <p className="text-slate-400 text-sm">45-60 Minute Strategic Call</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mr-4 shrink-0 text-slate-400 border border-slate-700">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <p className="text-white font-bold">Contact</p>
                  <p className="text-slate-400 text-sm">+91 80747 27857</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-slate-800">
            <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Location</p>
            <p className="text-slate-400 text-sm mt-2">Available for Virtual and In-person meetings across Hyderabad.</p>
          </div>
        </div>

        {/* Right Side Interaction Panel */}
        <div className="p-12 md:flex-grow relative overflow-hidden bg-slate-800 flex flex-col justify-center">
          {step === 'datetime' && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-6">1. Select a Date ({currentMonthYear})</h3>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                  {calendarDays.map((d) => (
                    <button
                      key={d.iso}
                      onClick={() => setSelectedDate(d.iso)}
                      className={`h-16 sm:h-20 flex flex-col items-center justify-center rounded-xl text-sm font-bold transition-all border ${selectedDate === d.iso ? 'bg-white text-slate-900 border-white shadow-xl scale-105' : 'bg-slate-700/50 text-slate-300 border-transparent hover:bg-slate-700 hover:border-slate-600'}`}
                    >
                      <span className="text-xs font-medium opacity-60 uppercase tracking-wider">{d.day}</span>
                      <span className="text-xl">{d.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-12">
                <h3 className="text-xl font-bold text-white mb-6">2. Select a Time Slot</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {times.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`py-3 rounded-xl text-sm font-bold transition-all border ${selectedTime === t ? 'bg-white text-slate-900 border-white shadow-lg' : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:bg-slate-700/30'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!selectedDate || !selectedTime}
                onClick={() => setStep('contact')}
                className={`w-full py-5 rounded-2xl text-lg font-bold transition-all flex items-center justify-center ${(!selectedDate || !selectedTime) ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-slate-200 text-slate-900 hover:bg-white shadow-2xl active:scale-95'}`}
              >
                Proceed to Details
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </div>
          )}

          {step === 'contact' && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
              <div className="flex items-center mb-8">
                <button onClick={() => setStep('datetime')} className="mr-4 text-slate-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                </button>
                <h3 className="text-2xl font-bold text-white">Your Information</h3>
              </div>
              <p className="text-slate-400 mb-8">
                Appointment for {selectedDate && new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {selectedTime}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Phone Number</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                    placeholder="name@company.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Brief Topic</label>
                  <textarea
                    rows={3}
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
                    placeholder="E.g. Property due diligence for a new industrial site..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 rounded-2xl bg-white text-slate-900 font-bold text-lg hover:shadow-2xl transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-slate-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Scheduling...
                    </>
                  ) : 'Confirm and Book'}
                </button>
              </form>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-12 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-green-500/30">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-4">Appointment Scheduled!</h3>
              <p className="text-slate-400 mb-10 max-w-sm mx-auto">
                Thank you, {formData.name}. We have sent a confirmation email to {formData.email} with calendar invites.
              </p>
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-slate-700 text-white rounded-xl font-bold hover:bg-slate-600 transition-all"
              >
                Book Another Session
              </button>
            </div>
          )}
        </div>
      </div>
    </div >
  );
};
