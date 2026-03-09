import React, { useState } from 'react';

const SOCIALS = [
    { label: "ArtStation", href: "#", icon: "fa-artstation", color: "text-blue-400 border-blue-400/50 bg-blue-500/10" },
    { label: "Instagram", href: "#", icon: "fa-instagram", color: "text-pink-500 border-pink-500/50 bg-pink-500/10" },
    { label: "Twitter / X", href: "#", icon: "fa-x-twitter", color: "text-white border-white/50 bg-white/10" },
    { label: "Reddit", href: "#", icon: "fa-reddit-alien", color: "text-orange-500 border-orange-500/50 bg-orange-500/10" },
    { label: "Telegram", href: "#", icon: "fa-telegram", color: "text-sky-400 border-sky-400/50 bg-sky-500/10" }
];

const SocialList: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('hallifargm@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Returns the opacity value (0 to 1) for the "Active/Colored" state
  const getActiveOpacity = (index: number) => {
      // If mouse is not over the list, no icons are colored (0% color, 100% gray)
      if (hoveredIndex === null) return 0;
      
      const dist = Math.abs(hoveredIndex - index);
      
      // Target: 100% Color
      if (dist === 0) return 1;
      
      // Neighbor 1: 40% Color
      if (dist === 1) return 0.4;
      
      // Neighbor 2: 10% Color
      if (dist === 2) return 0.1;
      
      // Far away: 0% Color (Pure Gray)
      return 0;
  };

  return (
    <div className="flex flex-col items-start justify-center gap-5">
      {/* 
        Wrapper for Social Links specifically. 
        This ensures onMouseLeave triggers when moving DOWN to the email button.
      */}
      <div 
        className="flex flex-col gap-5"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {SOCIALS.map((social, index) => {
            const activeOpacity = getActiveOpacity(index);
            const isSlideOut = activeOpacity > 0;
            
            return (
                <a 
                    key={social.label}
                    href={social.href}
                    onMouseEnter={() => setHoveredIndex(index)}
                    // pr-[150px] maintains the extended hit area
                    className="flex items-center gap-4 transition-all duration-700 ease-out w-max pr-[150px] -mr-[150px] group"
                >
                    {/* 
                        Icon Container (Layered Approach) 
                        We stack the Gray version and Colored version.
                        We cross-fade their opacities to ensure the icon is always 100% visible,
                        just changing from Gray to Color.
                    */}
                    <div className="relative w-12 h-12">
                        
                        {/* Layer 1: Base (Gray) - Fades OUT as color fades IN */}
                        <div 
                            className="absolute inset-0 flex items-center justify-center rounded-full border border-white/5 bg-white/5 backdrop-blur-sm text-zinc-500 transition-opacity duration-700 ease-out"
                            style={{ opacity: 1 - activeOpacity }}
                        >
                            <i className={`fa-brands ${social.icon} text-xl`}></i>
                        </div>

                        {/* Layer 2: Active (Color) - Fades IN based on proximity */}
                        <div 
                            className={`absolute inset-0 flex items-center justify-center rounded-full border shadow-lg ${social.color} transition-opacity duration-700 ease-out`}
                            style={{ opacity: activeOpacity }}
                        >
                            <i className={`fa-brands ${social.icon} text-xl`}></i>
                        </div>

                    </div>
                    
                    {/* Text & Arrow - Opacity matches the icon color intensity */}
                    <div 
                        className={`flex items-center gap-3 overflow-hidden transition-all duration-700 ease-out whitespace-nowrap ${
                            isSlideOut ? 'max-w-xs' : 'max-w-0'
                        }`}
                        style={{ opacity: activeOpacity }}
                    >
                        <span className="text-sm font-bold uppercase tracking-widest text-white pl-2">
                            {social.label}
                        </span>
                        <i className="fa-solid fa-arrow-right -rotate-45 text-xs text-violet-500"></i>
                    </div>
                </a>
            );
        })}
      </div>
      
      {/* Separator Line */}
      <div className="h-px w-12 bg-white/10 my-2"></div>

      {/* Email Copy Button */}
      <button 
        onClick={handleCopyEmail}
        className="group flex items-center gap-4 transition-all duration-300 w-max cursor-pointer pr-[150px] -mr-[150px]"
      >
            <div className={`w-12 h-12 flex items-center justify-center rounded-full border bg-transparent transition-all duration-500 shadow-lg ${
                copied 
                ? 'border-green-500 text-green-500 bg-green-500/10' 
                : 'border-zinc-800 text-zinc-600 group-hover:text-white group-hover:border-violet-600 group-hover:bg-violet-600'
            }`}>
                <i className={`text-lg ${copied ? 'fa-solid fa-check' : 'fa-regular fa-envelope'}`}></i>
            </div>
            <div className="flex items-center gap-3 max-w-0 overflow-hidden opacity-0 group-hover:max-w-lg group-hover:opacity-100 transition-all duration-500 ease-out whitespace-nowrap">
                <span className={`text-sm font-bold tracking-widest pl-2 ${copied ? 'text-green-400' : 'text-white'}`}>
                    {copied ? 'Copied to Clipboard!' : 'hallifargm@gmail.com'}
                </span>
                {!copied && (
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wide border border-zinc-700 px-1.5 py-0.5 rounded">
                        Copy
                    </span>
                )}
            </div>
      </button>
    </div>
  );
};

export default SocialList;