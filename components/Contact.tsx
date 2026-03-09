import React, { useEffect, useRef, useState } from 'react';

const Contact: React.FC = () => {
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const handlePopulate = (e: Event) => {
        const customEvent = e as CustomEvent;
        if (customEvent.detail && messageRef.current) {
            setFormData(prev => ({ ...prev, message: customEvent.detail }));
        }
    };
    window.addEventListener('populateMessage', handlePopulate);
    return () => window.removeEventListener('populateMessage', handlePopulate);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      alert("Transmission Sent! (Demo)");
      setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-32 px-6 max-w-[1400px] mx-auto mb-20">
      <div className="bg-[#0f1012]/80 backdrop-blur-3xl border border-white/5 p-8 md:p-16 rounded-sm relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-500/10 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="max-w-2xl mx-auto text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold uppercase text-white mb-6">Initialize Contact</h2>
              <p className="text-zinc-400">Ready to start? Fill out the form below or send a direct email to <span className="text-white border-b border-zinc-500 pb-0.5 cursor-pointer hover:text-zinc-300 hover:border-zinc-300 transition-all">hello@alexrivera.cg</span></p>
          </div>

          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-zinc-900/50 border border-zinc-700/50 p-4 text-zinc-200 focus:border-zinc-400 focus:outline-none transition-colors rounded-sm" 
                        placeholder="John Doe" 
                      />
                  </div>
                  <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-zinc-900/50 border border-zinc-700/50 p-4 text-zinc-200 focus:border-zinc-400 focus:outline-none transition-colors rounded-sm" 
                        placeholder="john@example.com" 
                      />
                  </div>
              </div>
              
              <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Project Details</label>
                  <textarea 
                    ref={messageRef}
                    rows={6} 
                    required
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-zinc-900/50 border border-zinc-700/50 p-4 text-zinc-200 focus:border-zinc-400 focus:outline-none transition-colors rounded-sm" 
                    placeholder="Describe your project..."
                  ></textarea>
              </div>

              <div className="flex justify-center pt-4">
                  <button type="submit" className="px-12 py-4 bg-transparent border border-zinc-600 hover:bg-zinc-800 text-white font-bold uppercase tracking-widest transition-all">
                      Send Transmission
                  </button>
              </div>
          </form>
      </div>
    </section>
  );
};

export default Contact;