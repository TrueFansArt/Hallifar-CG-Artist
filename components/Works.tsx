import React from 'react';
import { WORKS } from '../constants';

const Works: React.FC = () => {
  return (
    <section id="works" className="py-32 px-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <h2 className="text-4xl md:text-6xl font-bold uppercase text-zinc-200 leading-tight">
              Selected<br/>Works
          </h2>
          <a href="#" className="px-8 py-4 text-sm font-bold uppercase tracking-widest border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white hover:text-black transition-all rounded-sm">
              View ArtStation
          </a>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[400px]">
          {WORKS.map((work) => (
              <div 
                key={work.id}
                className={`${work.span === 'large' ? 'lg:col-span-8' : 'lg:col-span-4'} group relative overflow-hidden rounded-sm cursor-pointer border border-white/5`}
              >
                  <img 
                    src={work.image} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    alt={work.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                      <h3 className="text-2xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{work.title}</h3>
                      <p className="text-zinc-300 text-sm uppercase tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{work.category}</p>
                  </div>
              </div>
          ))}
      </div>
    </section>
  );
};

export default Works;