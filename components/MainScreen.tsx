import React, { useState, useEffect } from 'react';
import WorkSlider from './WorkSlider';
import SocialList from './SocialList';
import BannerSlider from './BannerSlider';

const MainScreen: React.FC = () => {
  const [isPricingMode, setIsPricingMode] = useState(false);
  const [isAboutMode, setIsAboutMode] = useState(false);
  
  // Idle state (auto-hide on inactivity)
  const [isIdle, setIsIdle] = useState(false);
  
  // Immersive mode state (manual toggle via double-click)
  const [isImmersiveMode, setIsImmersiveMode] = useState(false);

  // Unified flag to hide UI elements if either Idle OR Immersive mode is active
  const isUIHidden = isIdle || isImmersiveMode;

  const togglePricing = () => {
    if (isAboutMode) setIsAboutMode(false);
    // Exit immersive mode on interaction
    setIsImmersiveMode(false);
    setIsPricingMode(!isPricingMode);
  };

  const toggleAbout = () => {
    if (isPricingMode) setIsPricingMode(false);
    // Exit immersive mode on interaction
    setIsImmersiveMode(false);
    setIsAboutMode(!isAboutMode);
  };

  // Helper to return to standard Portfolio view
  const resetModes = () => {
    setIsPricingMode(false);
    setIsAboutMode(false);
    // Also exit immersive mode if navigating
    setIsImmersiveMode(false);
  };

  // Double click handler for the main container
  const handleDoubleClick = (e: React.MouseEvent) => {
    // Prevent triggering if double-clicking on interactive elements (buttons, links)
    if ((e.target as HTMLElement).closest('button, a, .interactive-area')) {
        return;
    }
    
    // If enabling immersive mode, clear other overlays for better view
    if (!isImmersiveMode) {
        setIsPricingMode(false);
        setIsAboutMode(false);
    }
    
    setIsImmersiveMode(!isImmersiveMode);
  };

  // Idle Timer Logic
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const resetTimer = () => {
      // Mouse movement resets 'Idle' state, but DOES NOT affect 'Immersive' state
      setIsIdle(false);
      clearTimeout(timeoutId);
      // Set idle after 1 minute (60000ms) of inactivity
      timeoutId = setTimeout(() => {
        // Automatically close overlays (return to Portfolio) when going idle
        setIsPricingMode(false);
        setIsAboutMode(false);
        setIsIdle(true);
      }, 60000);
    };

    // Listen for common user interactions
    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('mousedown', resetTimer);
    window.addEventListener('keydown', resetTimer);
    window.addEventListener('touchstart', resetTimer);
    window.addEventListener('scroll', resetTimer);

    // Init timer
    resetTimer();

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('mousedown', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      window.removeEventListener('touchstart', resetTimer);
      window.removeEventListener('scroll', resetTimer);
    };
  }, []);

  return (
    <main 
        className="relative w-full h-screen overflow-hidden bg-black"
        onDoubleClick={handleDoubleClick}
    >
      
      {/* Slider Layer */}
      <WorkSlider 
        isPricingMode={isPricingMode} 
        isAboutMode={isAboutMode} 
        isIdle={isUIHidden} // Passing isUIHidden forces the visual style of Idle mode
        onResetModes={resetModes}
      />

      {/* Foreground UI Layer (Click-through container) */}
      <div className={`relative z-10 w-full h-full pointer-events-none p-8 md:p-12 flex flex-col justify-between transition-opacity duration-1000 ease-in-out ${
          isUIHidden ? 'opacity-10' : 'opacity-100'
      }`}>
        
        {/* Header / Logo (Top Left) - INTERACTIVE */}
        <button 
            onClick={toggleAbout}
            className={`pointer-events-auto w-fit relative flex items-start gap-6 max-w-2xl transition-all duration-1000 ease-in-out group text-left outline-none ${
                isUIHidden ? 'scale-50 origin-top-left' : 'scale-100 origin-top-left'
            }`}
        >
            {/* SVG Golden Cross Glow */}
            <div className={`absolute left-[5.5rem] md:left-[7.5rem] top-12 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] pointer-events-none z-0 mix-blend-screen transition-all duration-1000 ease-in-out ${
                isAboutMode ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}>
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <defs>
                        <radialGradient id="goldGlow" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                            <stop offset="15%" stopColor="#FDE047" stopOpacity="0.8" /> {/* yellow-300 */}
                            <stop offset="40%" stopColor="#CA8A04" stopOpacity="0.4" /> {/* yellow-600 */}
                            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    <g filter="blur(12px)">
                        <ellipse cx="100" cy="100" rx="90" ry="4" fill="url(#goldGlow)" opacity="0.8" />
                        <ellipse cx="100" cy="100" rx="4" ry="90" fill="url(#goldGlow)" opacity="0.8" />
                        <circle cx="100" cy="100" r="25" fill="url(#goldGlow)" opacity="0.6" />
                    </g>
                </svg>
            </div>

            {/* Avatar Placeholder (Square) */}
            <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 relative transition-all duration-500 -ml-5 -mt-5 z-10">
                <img 
                    src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/AVA_ForSite_160.png" 
                    alt="Avatar" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
                />
            </div>

            <div className="flex flex-col justify-start -mt-[5px] relative z-10">
                <h1 className={`text-3xl md:text-5xl font-extrabold uppercase tracking-[0.12em] leading-none mix-blend-difference transition-all duration-1000 ${
                    isAboutMode ? 'text-yellow-100 drop-shadow-[0_2px_10px_rgba(234,179,8,0.5)]' : 'text-white group-hover:text-yellow-100'
                }`}>
                    Hallifar
                </h1>
                <div className="flex items-center gap-3 mt-2 pl-1 mb-4">
                    <div className={`h-[2px] w-6 transition-colors duration-1000 ${isAboutMode ? 'bg-yellow-400 box-shadow-[0_0_10px_rgba(250,204,21,1)]' : 'bg-violet-500 group-hover:bg-yellow-500'}`}></div>
                    <h2 className={`text-xs md:text-sm uppercase tracking-[0.3em] font-bold mix-blend-plus-lighter transition-colors duration-1000 ${
                        isAboutMode ? 'text-yellow-200' : 'text-zinc-400 group-hover:text-yellow-200/80'
                    }`}>
                        Freelance CG Artist
                    </h2>
                </div>

                {/* Software Icons Block */}
                <div className={`flex items-center gap-5 pl-1 transition-all duration-1000 ${
                    isAboutMode 
                    ? '[&>img]:grayscale-0 [&>img]:opacity-100 [&>img]:drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]' 
                    : '[&>img]:grayscale [&>img]:opacity-40 group-hover:[&>img]:opacity-100 group-hover:[&>img]:grayscale-0'
                }`}>
                    <img src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Iconki/Zbrush_ico.png" className="w-7 h-7 object-contain transition-all duration-1000" title="ZBrush" />
                    <img src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Iconki/Blender_ico.png" className="w-7 h-7 object-contain transition-all duration-1000" title="Blender" />
                    <img src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Iconki/3DCoat_ico.png" className="w-7 h-7 object-contain transition-all duration-1000" title="3DCoat" />
                    <img src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Iconki/Substance_ico.png" className="w-7 h-7 object-contain transition-all duration-1000" title="Substance Painter" />
                    <img src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Iconki/Unreal_ico.png" className="w-7 h-7 object-contain transition-all duration-1000" title="Unreal Engine" />
                    <img src="https://cdn.jsdelivr.net/gh/TrueFansArt/assets@main/Iconki/Ps_ico.png" className="w-7 h-7 object-contain transition-all duration-1000" title="Photoshop" />
                </div>
            </div>
        </button>

        {/* Status Indicator / Mode Toggle (Top Center) */}
        <button 
            onClick={togglePricing}
            className={`absolute top-8 md:top-12 left-1/2 -translate-x-1/2 z-50 pointer-events-auto hidden lg:flex items-center gap-4 px-8 py-3 rounded-full border backdrop-blur-md shadow-[0_0_20px_rgba(34,197,94,0.1)] transition-all duration-1000 ease-in-out group ${
                isPricingMode 
                ? 'bg-violet-600/80 border-violet-400 hover:bg-violet-600' 
                : 'bg-black/40 border-white/10 hover:bg-black/60 hover:border-white/30'
            } ${isUIHidden ? 'scale-50 origin-top' : 'scale-100 origin-top'}`}
        >
            <span className="relative flex h-3 w-3">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPricingMode ? 'bg-white' : 'bg-green-400'}`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isPricingMode ? 'bg-white' : 'bg-green-500'}`}></span>
            </span>
            <span className="text-base font-extrabold uppercase tracking-[0.15em] text-white">
                {isPricingMode ? 'Viewing Pricelist' : 'Commissions OPEN'} 
                <span className={`ml-2 ${isPricingMode ? 'text-violet-200' : 'text-zinc-500'}`}>6/8</span>
            </span>
        </button>

        {/* Center-Left: Social Links */}
        <div className={`absolute top-1/2 left-8 md:left-12 -translate-y-1/2 pointer-events-auto z-50 transition-all duration-1000 ease-in-out ${
            isUIHidden ? 'scale-50 origin-left' : 'scale-100 origin-left'
        }`}>
            <SocialList />
        </div>

        {/* Bottom Left: BANNER SLIDER ONLY */}
        {/* Absolute position with tight constraints ensures it doesn't block the center pagination */}
        <div className={`absolute bottom-8 left-8 md:bottom-12 md:left-12 z-50 pointer-events-auto transition-all duration-1000 ease-in-out ${
            isUIHidden ? 'scale-50 origin-bottom-left opacity-0' : 'scale-100 origin-bottom-left opacity-100'
        }`}>
            <BannerSlider />
        </div>

      </div>
    </main>
  );
};

export default MainScreen;