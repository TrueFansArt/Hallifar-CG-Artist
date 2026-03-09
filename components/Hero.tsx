import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen relative pt-24 pb-12 px-6 max-w-[1400px] mx-auto flex flex-col justify-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 h-full items-center">
        
        {/* Main Content Area (Left) */}
        <div className="lg:col-span-9 flex flex-col gap-6 z-10 animate-fade-in-up">
            {/* Title */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold uppercase text-white leading-[0.9] tracking-tighter mix-blend-screen drop-shadow-2xl">
                Hallifar
            </h1>

            {/* Subtitle/Tagline */}
            <div className="flex items-center gap-4 text-violet-300 uppercase tracking-[0.2em] text-lg md:text-xl font-bold">
                <span className="w-12 h-[2px] bg-violet-500"></span>
                Freelance CG Artist
            </div>

            {/* Portrait Image (Under Title) */}
            <div className="relative w-full max-w-2xl mt-8">
                 <div className="aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-sm border border-white/10 bg-white/5 backdrop-blur-sm shadow-2xl">
                    <img 
                        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop" 
                        alt="Hallifar Portrait" 
                        className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-700 object-[50%_30%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent"></div>
                 </div>
            </div>

            {/* Description */}
            <p className="max-w-xl text-lg md:text-xl text-zinc-300 font-light leading-relaxed font-serif italic mt-4 border-l border-zinc-700 pl-6">
                Crafting hyper-realistic environments and character assets for the digital frontier.
            </p>
        </div>

        {/* Sidebar (Right) - Social Links List */}
        <div className="lg:col-span-3 flex lg:flex-col lg:justify-end lg:items-end lg:h-full lg:pb-12 gap-6 z-10">
            <div className="flex flex-col gap-4 text-right">
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-4 border-b border-violet-500/30 pb-2 w-full text-right hidden lg:block">
                    Connect
                </span>
                {[
                    { label: "ArtStation", href: "#" },
                    { label: "Instagram", href: "#" },
                    { label: "X / Twitter", href: "#" },
                    { label: "YouTube", href: "#" },
                    { label: "LinkedIn", href: "#" }
                ].map((social) => (
                    <a 
                        key={social.label}
                        href={social.href}
                        className="group flex items-center lg:justify-end gap-3 text-zinc-400 hover:text-white transition-all duration-300"
                    >
                        <span className="text-sm font-bold uppercase tracking-widest group-hover:translate-x-[-5px] transition-transform">
                            {social.label}
                        </span>
                        <span className="w-1.5 h-1.5 bg-zinc-700 group-hover:bg-violet-500 rounded-full transition-colors hidden lg:block"></span>
                    </a>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;