import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: 'Interested in...',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      return;
    }
    setIsSubmitting(true);
    // Simulate real API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        interest: 'Interested in...',
        message: ''
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-emerald-50 rounded-[50px] overflow-hidden grid lg:grid-cols-2 shadow-sm border border-emerald-100/50">
          {/* Form Side */}
          <div className="p-8 md:p-12 lg:p-20 flex flex-col justify-center">
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Ready to Transform Your Life?
            </h3>
            <p className="text-slate-600 mb-10 leading-relaxed max-w-md">
              Book a free 15-minute discovery call with our certified nutrition experts today and find your perfect meal mapping.
            </p>
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all text-slate-850" 
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all text-slate-850" 
                    />
                  </div>
                  
                  <div className="relative">
                    <select 
                      id="interest-select"
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all text-slate-850 appearance-none font-medium cursor-pointer"
                    >
                      <option disabled>Interested in...</option>
                      <option value="Personalized Meal Plans">Personalized Meal Plans</option>
                      <option value="Corporate Programme">Corporate Programs</option>
                      <option value="Weight Management">Weight Management Solutions</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-slate-500">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                      </svg>
                    </div>
                  </div>
                  
                  <textarea 
                    rows={4} 
                    placeholder="Briefly describe your lifestyle goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 outline-none transition-all text-slate-850 resize-none"
                  ></textarea>
                  
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 text-white py-4.5 rounded-2xl font-bold hover:bg-emerald-600 active:scale-98 transition-all shadow-lg hover:shadow-emerald-200/50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Saving Reservation...
                      </span>
                    ) : (
                      <>
                        <Calendar size={18} /> Schedule Discovery Call
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  id="contact-success-panel"
                  className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-md text-center max-w-md mx-auto"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-2">Reservation Secured!</h4>
                  <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    Thank you. One of our lead dietitians will reach out to schedule your 15-minute discovery consultation within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-emerald-600 hover:text-emerald-700 font-bold text-sm transition-colors cursor-pointer"
                  >
                    Submit another response
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Graphic/Image Side */}
          <div className="hidden lg:block relative min-h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800" 
              alt="Fresh healthy nutrition and premium foods layout" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
