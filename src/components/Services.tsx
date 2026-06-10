import { motion } from 'motion/react';
import { Calendar, Users, MessageSquare, Award, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    { 
      title: "Precision Meal Planning", 
      desc: "Analytical, meal schedules tailored perfectly to your DNA, health metrics, and metabolic requirements.", 
      icon: <Calendar className="text-emerald-600 group-hover:text-white transition-colors" size={24} /> 
    },
    { 
      title: "Corporate Wellness", 
      desc: "Boost team performance and overall workplace morale with dietitian-approved office micro-catering plans.", 
      icon: <Users className="text-emerald-600 group-hover:text-white transition-colors" size={24} /> 
    },
    { 
      title: "Clinical Consultations", 
      desc: "1-on-[1] virtual and in-person guidance sessions with board-certified nutritionists to solve gut health & metabolic issues.", 
      icon: <MessageSquare className="text-emerald-600 group-hover:text-white transition-colors" size={24} /> 
    },
    { 
      title: "Performance Nutrition", 
      desc: "Strict macro-tracked, clean calorie meals engineered for professional athletes, martial artists, and high performers.", 
      icon: <Award className="text-emerald-600 group-hover:text-white transition-colors" size={24} /> 
    },
  ];

  return (
    <section id="services" className="py-24 bg-white border-b border-slate-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-xs mb-4">Our Core Capabilities</h2>
          <h3 className="text-4 text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Expertise Driven by Science, Delivered with Taste
          </h3>
          <p className="text-slate-600 text-base leading-relaxed">
            We bridge the gap between rigorous clinical diet research and gourmet, fine-dining culinary production.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8" id="services-grid">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all group duration-300 flex flex-col h-full justify-between"
              id={`service-card-${i}`}
            >
              <div>
                {/* Icon Wrapper */}
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-emerald-600 transition-colors duration-300">
                  {s.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  {s.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {s.desc}
                </p>
              </div>
              <button 
                className="text-emerald-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all cursor-pointer mt-auto w-fit"
                id={`learn-more-btn-${i}`}
              >
                Learn More <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
