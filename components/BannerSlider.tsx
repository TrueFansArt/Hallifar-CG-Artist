import React, { useState, useEffect, useRef } from 'react';

// Content for the banners
const BANNERS = [
    {
        id: 1,
        bg: "https://i.pinimg.com/1200x/6e/ed/44/6eed449f7e13dc0701622d4d08639812.jpg", 
    },
    {
        id: 2,
        bg: "https://i.pinimg.com/1200x/85/75/f5/8575f59a897afb61f7f3280c1f38e946.jpg", 
    },
    {
        id: 3,
        bg: "https://i.pinimg.com/1200x/12/b8/82/12b882a071be5a9ecad4ff8e39872011.jpg", 
    }
];

const BannerSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  
  // Ref for scroll throttling
  const lastScrollTime = useRef(0);

  // Auto-rotate slides (Only if NOT hovered)
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, 5000); // 5 seconds per slide

    return () => clearInterval(interval);
  }, [isHovered]);

  // Auto-restore from minimized state after 1 minute
  useEffect(() => {
    if (isMinimized) {
        const timer = setTimeout(() => {
            setIsMinimized(false);
        }, 60000); // 60000ms = 1 minute
        return () => clearTimeout(timer);
    }
  }, [isMinimized]);

  // Handle Mouse Wheel Navigation
  const handleWheel = (e: React.WheelEvent) => {
    // Only handle wheel if hovered
    if (!isHovered) return;
    
    e.stopPropagation(); // Prevent page scroll
    
    const now = Date.now();
    // Simple throttle: allow change every 300ms to prevent crazy spinning
    if (now - lastScrollTime.current < 300) return;
    
    lastScrollTime.current = now;

    if (e.deltaY > 0) {
        // Scroll Down -> Next
        setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    } else {
        // Scroll Up -> Prev
        setCurrentIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
    }
  };

  const toggleMinimize = (e: React.MouseEvent) => {
      e.stopPropagation();
      setIsMinimized(!isMinimized);
  };

  return (
    <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onWheel={handleWheel}
        className={`w-[270px] h-[180px] relative group cursor-pointer 
                    transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] origin-bottom-left
                    ${isMinimized 
                        ? 'scale-[0.33] opacity-30 hover:opacity-100 z-40' // Minimized State
                        : 'scale-100 opacity-100 hover:scale-[2] hover:z-[100] hover:shadow-2xl' // Normal State
                    }
                   `}
    >
        {/* 
          INVISIBLE HIT AREA EXTENSION 
          Extends -80px Left and -80px Bottom to catch mouse when moving towards screen edges.
          Does NOT extend Top or Right, allowing natural exit to trigger MouseLeave.
        */}
        <div className="absolute -left-20 -bottom-20 w-[calc(100%+5rem)] h-[calc(100%+5rem)] z-[-1] bg-transparent" />

        {/* Visual Content Container - Handles Clipping & Background */}
        <div className="absolute inset-0 rounded-lg overflow-hidden bg-zinc-900/50 backdrop-blur-sm shadow-xl">
            
            {/* Slides */}
            {BANNERS.map((banner, index) => (
                <div 
                    key={banner.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                >
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img 
                            src={banner.bg} 
                            alt="Banner" 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                </div>
            ))}

            {/* Toggle Minimize/Maximize Button */}
            {/* Placed INSIDE the overflow-hidden container to ensure corners are clipped perfectly */}
            <button 
                onClick={toggleMinimize}
                className={`absolute z-50 flex items-center justify-center transition-all duration-300 text-white
                    ${isMinimized 
                        ? 'inset-0 w-full h-full bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100' // Big Maximize Overlay Mode
                        : 'top-2 right-2 w-8 h-8 bg-transparent opacity-0 group-hover:opacity-50 group-hover:scale-50 hover:!opacity-100 hover:!scale-100 hover:bg-black/20 hover:backdrop-blur-md' // Small Corner Minimize Mode
                    }`}
                title={isMinimized ? "Maximize" : "Minimize"}
            >
                {/* 
                  Icon Sizes:
                  - Minimize: fa-arrow-down rotated 45deg (points South-West)
                  - Maximize: fa-expand (text-[100px])
                */}
                <i className={`fa-solid ${isMinimized ? 'fa-expand text-[100px]' : 'fa-arrow-down rotate-45 text-lg'}`}></i>
            </button>

            {/* 
               Pagination Dots 
               Logic:
               1. isMinimized? Hidden.
               2. !isMinimized? 
                  - Default: opacity-0 (Hidden).
                  - Group Hover (Slider): flex opacity-50 scale-50 (Visible, small, semi-transparent).
                  - Self Hover (Dots): !opacity-100 !scale-100 bg-black/20 backdrop-blur-md (Fully visible, normal size, glass bg).
            */}
            <div className={`absolute bottom-3 left-1/2 -translate-x-1/2 z-20 gap-1.5 p-1.5 rounded-full transition-all duration-300
                ${isMinimized 
                    ? 'opacity-0 hidden' 
                    : 'flex opacity-0 group-hover:opacity-50 group-hover:scale-50 hover:!opacity-100 hover:!scale-100 hover:bg-black/20 hover:backdrop-blur-md'
                }`}
            >
                {BANNERS.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={(e) => {
                            e.stopPropagation();
                            setCurrentIndex(idx);
                        }}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                            idx === currentIndex 
                            ? 'w-6 bg-white shadow-[0_0_5px_rgba(255,255,255,0.8)]' 
                            : 'w-1.5 bg-white/40 hover:bg-white/80'
                        }`}
                    />
                ))}
            </div>
        </div>
    </div>
  );
};

export default BannerSlider;