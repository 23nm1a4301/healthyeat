import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Sparkles, Utensils, Apple, Truck, UserCheck } from 'lucide-react';

export default function App() {
  const steps = [
    {
      num: "01",
      title: "Clinical Profiling",
      description: "Book a video run with our expert dietitians to analyze your genomic profiles, gut metrics, and health history.",
      icon: <UserCheck className="text-emerald-600" size={24} />
    },
    {
      num: "02",
      title: "Custom Menu Crafting",
      description: "Our proprietary AI engine and executive chef map a weekly micro-nutrient plan that satisfies your unique targets.",
      icon: <Apple className="text-emerald-600" size={24} />
    },
    {
      num: "03",
      title: "Gourmet Preparation",
      description: "We source 100% organic, seasonal ingredients cooked at low-temperature sous-vide to protect macro densities.",
      icon: <Utensils className="text-emerald-600" size={24} />
    },
    {
      num: "04",
      title: "Fresh Desk-side Delivery",
      description: "Meals are packed in chilled compostable containers and delivered right to your corporate office or home steps.",
      icon: <Truck className="text-emerald-600" size={24} />
    }
  ];

  return (
    <div className="font-sans text-slate-900 bg-white min-h-screen selection:bg-emerald-100 selection:text-emerald-900 scroll-smooth">
      {/* Dynamic top bar for ambient branding */}
      <div className="bg-slate-950 text-white text-[11px] py-2 px-6 flex justify-between items-center tracking-widest uppercase font-semibold">
        <span className="flex items-center gap-1.5"><Sparkles size={11} className="text-emerald-400" /> Clinical Dietetics meets Michelin Quality</span>
        <span className="hidden md:inline">Express Shipping Across Capital Metro Districts</span>
      </div>

      {/* Main Structural Layout */}
      <Navbar />
      
      <main id="main-content-flow">
        {/* HERO HEADER */}
        <Hero />

        {/* SERVICES INVENTORY */}
        <Services />

        {/* INTERACTIVE CLINICAL PROCESS TIMELINE */}
        <section id="approach" className="py-24 bg-slate-50 border-b border-slate-100">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-4">Our Seamless Approach</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">How HealthyEats Works</h3>
              <p className="text-slate-600">
                A streamlined, medical-grade meal journey custom-paved to deliver peak operational health and performance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" id="process-steps-row">
              {steps.map((st, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  id={`process-step-card-${idx}`}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-shadow"
                >
                  {/* Step Index Watermark */}
                  <div className="absolute right-6 top-4 text-7xl font-black text-slate-50 opacity-[0.6] group-hover:opacity-[1] group-hover:text-emerald-50 transition-all font-mono select-none">
                    {st.num}
                  </div>
                  
                  {/* Step Icon */}
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                    {st.icon}
                  </div>
                  
                  <h4 className="text-lg font-bold text-slate-900 mb-3 relative z-10 transition-colors group-hover:text-emerald-700">
                    {st.title}
                  </h4>
                  <p className="text-slate-500 text-sm leading-relaxed relative z-10">
                    {st.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SUBSCRIPTION RATES */}
        <Pricing />

        {/* BOOK CONSULTATION & SCHEDULER */}
        <Contact />
      </main>

      {/* FOOTER & ACCREDITATIONS */}
      <Footer />
    </div>
  );
}
