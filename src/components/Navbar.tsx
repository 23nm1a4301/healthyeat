import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      id="navbar-container"
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm border-b border-slate-100' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 group" id="nav-brand-link">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200 transition-transform group-hover:scale-105">
            <Leaf className="text-white" size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Healthy<span className="text-emerald-600">Eats</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-emerald-600 transition-colors" id="nav-link-services">Services</a>
          <a href="#plans" className="hover:text-emerald-600 transition-colors" id="nav-link-plans">Plans</a>
          <a href="#contact" className="hover:text-emerald-600 transition-colors" id="nav-link-contact">Contact</a>
          <button 
            id="nav-cta-btn"
            className="bg-slate-900 text-white px-6 py-2.5 rounded-full hover:bg-emerald-600 transition-all shadow-lg hover:shadow-emerald-200 cursor-pointer font-semibold"
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          id="mobile-menu-toggle"
          className="md:hidden text-slate-900 p-2 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer" 
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-5 text-base font-semibold text-slate-700">
              <a 
                href="#services" 
                className="hover:text-emerald-600 py-2 border-b border-slate-50 transition-colors" 
                onClick={() => setMobileMenu(false)}
              >
                Services
              </a>
              <a 
                href="#plans" 
                className="hover:text-emerald-600 py-2 border-b border-slate-50 transition-colors" 
                onClick={() => setMobileMenu(false)}
              >
                Plans
              </a>
              <a 
                href="#contact" 
                className="hover:text-emerald-600 py-2 border-b border-slate-50 transition-colors" 
                onClick={() => setMobileMenu(false)}
              >
                Contact
              </a>
              <button 
                id="mobile-nav-cta-btn"
                className="bg-slate-900 text-white w-full py-3.5 rounded-2xl hover:bg-emerald-600 text-center transition-all mt-4 font-bold"
                onClick={() => {
                  setMobileMenu(false);
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
