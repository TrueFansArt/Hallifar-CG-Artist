import React from 'react';
import { TECH_STACK } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Avatar Area */}
        <div className="relative group">
          <div className="aspect-[3/4] rounded-sm overflow-hidden border border-white/5 bg-white/5 backdrop-blur-md relative">
            <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600">
                <img 
                    src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop" 
                    alt="Portrait" 
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700" 
                />
            </div>
          </div>
          {/* Decorative border */}
          <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b border-r border-zinc-600"></div>
        </div>

        {/* Bio Text */}
        <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold uppercase text-zinc-200 leading-[1.1] tracking-tight">
                The Architect<br/>of Light & Form
            </h2>
            
            <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
                <p>
                    I am Alex Rivera, a senior CG generalist specializing in hard-surface modeling and procedural texturing. With over 8 years in the industry, I bridge the gap between technical precision and artistic vision.
                </p>
                <p>
                    My workflow integrates industry-standard tools to deliver assets that are not just visually stunning but production-ready for game engines and cinematic rendering.
                </p>
            </div>

            {/* Tech Stack Tags */}
            <div className="pt-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Software Proficiency</h3>
                <div className="flex flex-wrap gap-3">
                    {TECH_STACK.map(tech => (
                        <span key={tech} className="px-4 py-2 bg-white/5 border border-white/5 backdrop-blur-sm rounded-full text-xs font-semibold uppercase text-zinc-300 hover:bg-white/10 transition-colors cursor-default">
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;