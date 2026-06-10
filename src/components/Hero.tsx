import { motion } from 'motion/react';
import { ChevronRight, Play, Star, Utensils } from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-slate-50"
    >
      {/* Decorative colored backdrop */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 rounded-l-[120px] -z-10 hidden lg:block" />
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side: Editorial Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="hero-content"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Star size={16} fill="currentColor" className="text-emerald-600" />
            <span>Top Rated Nutrition Excellence 2026</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6 tracking-tight">
            Healthy Living Starts With <span className="text-emerald-600 tracking-tight">Better Eating</span>
          </h1>
          
          <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
            Personalized nutrition meets gourmet preparation. We don’t just deliver food; we deliver a lifestyle designed by clinical experts to help you thrive and perform.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              id="hero-get-started-btn"
              className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 cursor-pointer text-base"
              onClick={() => {
                const el = document.getElementById('plans');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Get Started <ChevronRight size={20} />
            </button>
            <button 
              id="hero-watch-story-btn"
              className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-slate-50 transition-all cursor-pointer text-base"
            >
              <Play size={18} fill="currentColor" className="text-slate-900" /> Watch Story
            </button>
          </div>
          
          {/* Key Achievements/Metrics */}
          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-slate-200 pt-8" id="hero-metrics">
            <div>
              <h4 className="text-3xl font-bold text-slate-900">10k+</h4>
              <p className="text-sm text-slate-500 mt-1">Meals Cooked</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-slate-900">500+</h4>
              <p className="text-sm text-slate-500 mt-1">Active Clients</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-slate-900">25+</h4>
              <p className="text-sm text-slate-500 mt-1">Dietitians</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Showcase Media & Floating widgets */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative justify-self-center lg:justify-self-end w-full max-w-lg lg:max-w-none"
          id="hero-media"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-[12px] border-white bg-slate-200 aspect-[4/3] lg:aspect-auto">
            <img 
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800" 
              alt="Healthy gourmet prepared meal preparation" 
              className="w-full h-full object-cover min-h-[350px] lg:min-h-[450px]"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Animated Floating Nutrition Card */}
          <motion.div 
            id="hero-floating-card"
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl z-20 flex items-center gap-4 border border-slate-100"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
              <Utensils size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Average Daily Intake</p>
              <p className="text-xl font-extrabold text-slate-900">1,850 kcal</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
