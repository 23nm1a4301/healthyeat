import { Leaf, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16" id="footer-grid">
          {/* Logo brand & introductory description */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6" id="footer-brand">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-md">
                <Leaf className="text-white" size={18} />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">HealthyEats</span>
            </div>
            
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed text-sm">
              Revolutionizing the way people eat by bridging the gap between clinical nutrition science and elegant culinary art. Your personalized health journey starts here.
            </p>
            
            {/* Social handles */}
            <div className="flex gap-4" id="footer-socials">
              <a 
                href="#" 
                aria-label="Instagram profile"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-600 hover:shadow-sm transition-all"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="#" 
                aria-label="Twitter profile"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-600 hover:shadow-sm transition-all"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="#" 
                aria-label="Facebook profile"
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:border-emerald-600 hover:shadow-sm transition-all"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
          
          {/* Services Links column */}
          <div>
            <h5 className="font-bold text-slate-900 text-sm tracking-wider uppercase mb-6">Services</h5>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">Meal Planning</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">Corporate Programs</a></li>
              <li><a href="#contact" className="hover:text-emerald-600 transition-colors">Dietitian Consulting</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">Athletic Nutrients</a></li>
            </ul>
          </div>
          
          {/* Corporate / Company Links column */}
          <div>
            <h5 className="font-bold text-slate-900 text-sm tracking-wider uppercase mb-6">Company</h5>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><a href="#" className="hover:text-emerald-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Careers</a></li>
              <li><a href="#plans" className="hover:text-emerald-600 transition-colors">Our Plans</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        {/* Underfoot copyrights */}
        <div className="pt-8 border-t border-slate-200 text-center text-slate-400 text-[11px] font-medium tracking-wide">
          © {currentYear} HealthyEats Nutrition Solutions Inc. All rights reserved. Crafted to clinical perfection.
        </div>
      </div>
    </footer>
  );
}
