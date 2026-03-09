import React, { useState, useMemo } from 'react';
import { SERVICES, COMPLEXITY_OPTIONS } from '../constants';

const Calculator: React.FC = () => {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [complexity, setComplexity] = useState('1');
  const [isCommercial, setIsCommercial] = useState(false);
  const [isRush, setIsRush] = useState(false);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];
  const complexityOption = COMPLEXITY_OPTIONS[complexity];

  const priceRange = useMemo(() => {
    let total = selectedService.basePrice * complexityOption.multiplier;
    if (isCommercial) total *= 1.3;
    if (isRush) total *= 1.5;

    const min = Math.floor(total);
    const max = Math.floor(total * 1.2);
    return { min, max };
  }, [selectedService, complexityOption, isCommercial, isRush]);

  const handleProceed = () => {
    const message = `Hi Alex,\n\nI'm interested in commissioning a project:\n\n- Service: ${selectedService.label}\n- Complexity: ${complexityOption.label}\n- Commercial License: ${isCommercial ? "Yes" : "No"}\n- Rush Delivery: ${isRush ? "Yes" : "No"}\n- Est. Budget: $${priceRange.min} - $${priceRange.max}\n\nHere are more details:`;
    
    // Dispatch custom event to populate contact form
    const event = new CustomEvent('populateMessage', { detail: message });
    window.dispatchEvent(event);
    
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-32 px-6 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
              <h2 className="text-4xl md:text-6xl font-bold uppercase text-zinc-200 mb-8 leading-tight">Estimation<br/>Engine</h2>
              <p className="text-zinc-400 text-lg mb-12">
                  Transparent pricing tailored to your project's needs. Select your requirements to generate an initial quote range before we talk.
              </p>
              
              <div className="bg-white/5 border border-white/5 backdrop-blur-md p-8 rounded-sm border-l-4 border-l-zinc-500 shadow-xl">
                  <h4 className="text-xl font-bold mb-2 text-zinc-200">Estimated Investment</h4>
                  <div className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
                    ${priceRange.min} - ${priceRange.max}
                  </div>
                  <p className="text-zinc-500 text-sm">*Final price subject to detailed brief review.</p>
              </div>
          </div>

          {/* Calculator Form */}
          <div className="bg-white/5 border border-white/5 backdrop-blur-md p-8 md:p-10 rounded-sm space-y-8 shadow-2xl">
              {/* Service Type */}
              <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Service Type</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SERVICES.map(service => (
                        <button 
                            key={service.id}
                            type="button" 
                            onClick={() => setSelectedServiceId(service.id)}
                            className={`w-full py-4 text-left px-6 border transition-all duration-200 ${
                                selectedServiceId === service.id 
                                ? 'bg-zinc-700 border-zinc-400 text-white' 
                                : 'bg-transparent border-zinc-700/50 text-zinc-300 hover:bg-white/5'
                            }`}
                        >
                            {service.label}
                        </button>
                      ))}
                  </div>
              </div>

              {/* Complexity Slider */}
              <div className="space-y-4">
                  <div className="flex justify-between">
                      <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Complexity</label>
                      <span className="text-sm text-white">{complexityOption.label}</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="3" 
                    value={complexity}
                    onChange={(e) => setComplexity(e.target.value)}
                    className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-zinc-200"
                  />
                  <div className="flex justify-between text-xs text-zinc-600 uppercase">
                      <span>Standard</span>
                      <span>High Detail</span>
                      <span>Cinematic</span>
                  </div>
              </div>

              {/* Extras */}
              <div className="space-y-3">
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Add-ons</label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={isCommercial}
                        onChange={(e) => setIsCommercial(e.target.checked)}
                        className="w-5 h-5 bg-transparent border border-zinc-500 rounded-sm checked:bg-zinc-200 appearance-none transition-all relative after:content-[''] after:absolute after:hidden after:w-3 after:h-3 after:bg-zinc-900 after:left-1 after:top-1 checked:after:block" 
                      />
                      <span className="text-zinc-300 group-hover:text-white transition-colors">Commercial License (+30%)</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={isRush}
                        onChange={(e) => setIsRush(e.target.checked)}
                        className="w-5 h-5 bg-transparent border border-zinc-500 rounded-sm checked:bg-zinc-200 appearance-none transition-all relative after:content-[''] after:absolute after:hidden after:w-3 after:h-3 after:bg-zinc-900 after:left-1 after:top-1 checked:after:block" 
                      />
                      <span className="text-zinc-300 group-hover:text-white transition-colors">Rush Delivery (+50%)</span>
                  </label>
              </div>

              <button 
                onClick={handleProceed}
                className="w-full py-4 bg-zinc-200 text-zinc-900 font-bold uppercase tracking-widest hover:bg-white transition-all mt-4 shadow-lg hover:shadow-zinc-200/20"
              >
                  Proceed with this Quote
              </button>
          </div>
      </div>
    </section>
  );
};

export default Calculator;