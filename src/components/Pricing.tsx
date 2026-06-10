import { Check } from 'lucide-react';

export default function Pricing() {
  const plans = [
    { 
      name: "Starter Plan", 
      price: "149", 
      features: [
        "5 Gourmet meals per week", 
        "Basic clinical nutrition guide", 
        "Standard digital support"
      ] 
    },
    { 
      name: "Performance Plan", 
      price: "299", 
      features: [
        "12 Gourmet meals per week", 
        "Monthly private consultation", 
        "Custom metabolic macro tracking", 
        "Priority route delivery"
      ], 
      highlighted: true 
    },
    { 
      name: "Elite Wellness Plan", 
      price: "499", 
      features: [
        "21 Custom meals per week", 
        "Weekly epigenetic & DNA analysis", 
        "24/7 Priority dietitian telephone access", 
        "Private chef custom preparation plans"
      ] 
    },
  ];

  return (
    <section id="plans" className="py-24 bg-slate-900 text-white overflow-hidden relative border-b border-slate-800">
      {/* Visual ambient gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-emerald-400 font-bold tracking-widest uppercase text-xs mb-4">Subscription Programs</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Invest in Your Long-term Health</h3>
          <p className="text-slate-400 text-base">
            No long-term contracts. Pause, resume, or modify your meal plan and dietitian consultations at any time.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch" id="pricing-grid">
          {plans.map((p, i) => (
            <div 
              key={i} 
              id={`pricing-card-${i}`}
              className={`relative p-8 lg:p-10 rounded-[40px] border flex flex-col justify-between transition-transform duration-300 ${
                p.highlighted 
                  ? 'bg-emerald-600 border-emerald-500 md:scale-105 z-10 shadow-xl shadow-emerald-950/50' 
                  : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600'
              }`}
            >
              <div>
                {p.highlighted && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-md">
                    Most Popular
                  </span>
                )}
                
                <h4 className="text-2xl font-bold mb-2 text-white">{p.name}</h4>
                
                <div className="flex items-baseline gap-1 mb-8 mt-4" id={`price-label-${i}`}>
                  <span className="text-5xl font-extrabold text-white tracking-tight">${p.price}</span>
                  <span className={`${p.highlighted ? 'text-emerald-100 font-medium' : 'text-slate-400'}`}>/month</span>
                </div>
                
                <ul className="space-y-4 mb-10" id={`pricing-features-${i}`}>
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3.5 text-sm">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        p.highlighted ? 'bg-emerald-500' : 'bg-slate-700'
                      }`}>
                        <Check size={12} className="text-white" />
                      </div>
                      <span className={p.highlighted ? 'text-emerald-50' : 'text-slate-300'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                id={`pricing-choose-btn-${i}`}
                className={`w-full py-4 rounded-2xl font-bold transition-all text-sm cursor-pointer shadow-md ${
                  p.highlighted 
                    ? 'bg-white text-emerald-900 hover:bg-slate-100 hover:shadow-lg' 
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-emerald-900/30'
                }`}
                onClick={() => {
                  const formEl = document.getElementById('contact-form');
                  if (formEl) {
                    formEl.scrollIntoView({ behavior: 'smooth' });
                    // Highlight the plan input option if it exists
                    const selectEl = document.getElementById('interest-select') as HTMLSelectElement;
                    if (selectEl) {
                      selectEl.value = "Personalized Meal Plans";
                    }
                  }
                }}
              >
                Choose {p.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
