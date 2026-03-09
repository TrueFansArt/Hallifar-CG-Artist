import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { WORKS } from '../constants';
import { Universe, Category } from '../types';
import Dock from './Dock';

interface WorkSliderProps {
    isPricingMode: boolean;
    isAboutMode: boolean;
    isIdle: boolean;
    onResetModes: () => void;
}

const UNIVERSES: Universe[] = ['WoW', 'BG3', 'D&D', 'Adventurers'];

// Helper to determine available categories for a given universe
const getCategoriesForUniverse = (universe: Universe): Category[] => {
    if (universe === 'Adventurers') {
        return ['OfficialArt', 'OCs'];
    }
    return ['FanArt', 'OCs'];
};

const ABOUT_DATA = {
    title: "The Architect",
    subtitle: "of Light & Form",
    text: "I am Hallifar, a senior CG generalist specializing in hard-surface modeling and procedural texturing. With over 8 years in the industry, I bridge the gap between technical precision and artistic vision, delivering assets that are not just visually stunning but production-ready.",
    image: "https://i.pinimg.com/736x/07/22/f1/0722f193260b5f420dafcdf1d97d388f.jpg"
};

const PRICING_BG = "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop"; // Abstract Dark Texture

// Mock Pricing Data with Background Images
const PRICING = [
    { 
        title: "Portrait", 
        price: "$150", 
        features: ["Head & Shoulders", "Simple Background", "High Res Render"],
        bg: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop" // Character Portrait Style
    },
    { 
        title: "Half Body", 
        price: "$280", 
        features: ["Waist Up", "Detailed Prop", "Dynamic Lighting"],
        bg: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=1000&auto=format&fit=crop" // Dynamic Pose
    },
    { 
        title: "Full Body", 
        price: "$450", 
        features: ["Full Character", "Complex Scene", "Commercial Use"],
        bg: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=1000&auto=format&fit=crop" // Full Scene
    },
];

const WorkSlider: React.FC<WorkSliderProps> = ({ isPricingMode, isAboutMode, isIdle, onResetModes }) => {
  const [activeUniverse, setActiveUniverse] = useState<Universe>('WoW');
  const [activeCategory, setActiveCategory] = useState<Category>('FanArt');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Scroll throttling refs
  const lastScrollTime = useRef(0);
  const SCROLL_COOLDOWN = 600; // ms

  // Dynamic categories based on current universe
  const currentCategories = useMemo(() => getCategoriesForUniverse(activeUniverse), [activeUniverse]);

  // Filter works based on Universe AND Category to determine NAVIGATION logic (what is "next")
  const filteredWorks = useMemo(() => 
    WORKS.filter(work => work.universe === activeUniverse && work.tab === activeCategory), 
  [activeUniverse, activeCategory]);

  // Determine the specific work object that should be displayed right now
  const currentWork = filteredWorks[currentIndex];

  // Helper to check content availability directly
  const getWorksFor = (u: Universe, c: Category) => WORKS.filter(w => w.universe === u && w.tab === c);
  const hasContent = (u: Universe, c: Category) => getWorksFor(u, c).length > 0;

  // --- Navigation Logic (Next / Prev) ---

  const goToNextSlide = () => {
    // 1. Next in current list
    if (currentIndex < filteredWorks.length - 1) {
      setCurrentIndex(currentIndex + 1);
      return;
    }

    // 2. Next Category
    const currentCatIndex = currentCategories.indexOf(activeCategory);
    let nextCatIndex = currentCatIndex + 1;
    
    // Look for next valid category in current universe
    while(nextCatIndex < currentCategories.length) {
        const nextCat = currentCategories[nextCatIndex];
        if (hasContent(activeUniverse, nextCat)) {
            setActiveCategory(nextCat);
            setCurrentIndex(0);
            return;
        }
        nextCatIndex++;
    }

    // 3. Next Universe
    let nextUnivIndex = (UNIVERSES.indexOf(activeUniverse) + 1) % UNIVERSES.length;
    let loopCount = 0;
    
    while(loopCount < UNIVERSES.length) {
        const nextUniv = UNIVERSES[nextUnivIndex];
        const nextUnivCats = getCategoriesForUniverse(nextUniv);
        
        for (const cat of nextUnivCats) {
             if (hasContent(nextUniv, cat)) {
                 setActiveUniverse(nextUniv);
                 setActiveCategory(cat);
                 setCurrentIndex(0);
                 return;
             }
        }
        nextUnivIndex = (nextUnivIndex + 1) % UNIVERSES.length;
        loopCount++;
    }
    
    // Fallback: Loop to start
    setCurrentIndex(0);
  };

  const goToPrevSlide = () => {
    // 1. Prev in current list
    if (currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
        return;
    }

    // 2. Prev Category
    const currentCatIndex = currentCategories.indexOf(activeCategory);
    let prevCatIndex = currentCatIndex - 1;
    
    while (prevCatIndex >= 0) {
        const prevCat = currentCategories[prevCatIndex];
        const works = getWorksFor(activeUniverse, prevCat);
        if (works.length > 0) {
            setActiveCategory(prevCat);
            setCurrentIndex(works.length - 1); // Go to last item
            return;
        }
        prevCatIndex--;
    }

    // 3. Prev Universe (Go backwards)
    let prevUnivIndex = (UNIVERSES.indexOf(activeUniverse) - 1 + UNIVERSES.length) % UNIVERSES.length;
    let loopCount = 0;
    
    while(loopCount < UNIVERSES.length) {
        const prevUniv = UNIVERSES[prevUnivIndex];
        const prevUnivCats = getCategoriesForUniverse(prevUniv);
        
        // iterate backwards through categories
        for (let i = prevUnivCats.length - 1; i >= 0; i--) {
             const cat = prevUnivCats[i];
             const works = getWorksFor(prevUniv, cat);
             if (works.length > 0) {
                 setActiveUniverse(prevUniv);
                 setActiveCategory(cat);
                 setCurrentIndex(works.length - 1); // Go to last item
                 return;
             }
        }
        prevUnivIndex = (prevUnivIndex - 1 + UNIVERSES.length) % UNIVERSES.length;
        loopCount++;
    }
  };

  // --- Event Handlers ---

  const handleUniverseChange = (universe: Universe) => {
    onResetModes();
    setActiveUniverse(universe);
    
    const newCategories = getCategoriesForUniverse(universe);
    
    // Check if the currently active category name exists in the new universe
    if (!newCategories.includes(activeCategory) || !hasContent(universe, activeCategory)) {
        const firstValidCat = newCategories.find(c => hasContent(universe, c));
        if (firstValidCat) setActiveCategory(firstValidCat);
    }
    setCurrentIndex(0);
  };

  const handleCategoryChange = (cat: Category) => {
      setActiveCategory(cat);
      setCurrentIndex(0);
  };

  const handleWheel = (e: React.WheelEvent) => {
     // Disable slider scroll when overlays are active to prevent confusion
     if (isPricingMode || isAboutMode) return;
     
     const now = Date.now();
     if (now - lastScrollTime.current < SCROLL_COOLDOWN) return;

     if (e.deltaY > 0) {
         // Scroll Down -> Next
         goToNextSlide();
         lastScrollTime.current = now;
     } else if (e.deltaY < 0) {
         // Scroll Up -> Prev
         goToPrevSlide();
         lastScrollTime.current = now;
     }
  };

  // Smart Auto-rotate Logic
  useEffect(() => {
    if (isPaused || isPricingMode || isAboutMode) return;

    const interval = setInterval(() => {
        goToNextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [currentIndex, activeUniverse, activeCategory, isPaused, isPricingMode, isAboutMode, filteredWorks.length, currentCategories]); 
  // Dependencies ensure logic is fresh, but interval resets on any interaction (which is good UX)

  const isOverlayActive = isPricingMode || isAboutMode;

  return (
    <div 
        className="fixed inset-0 w-full h-full z-0 bg-black"
        onWheel={handleWheel}
    >
      
      {/* 1. TOP NAV: Universes */}
      <div 
        className={`absolute top-0 w-full z-40 pt-8 md:pt-12 px-8 md:px-12 pointer-events-auto flex justify-center lg:justify-end transition-all duration-1000 ease-in-out ${
            isIdle ? 'scale-50 opacity-10 origin-top-right' : 'scale-100 opacity-100 origin-top-right'
        }`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex gap-8 px-8 py-4 bg-black/20 backdrop-blur-md rounded-full border border-white/5 transition-colors hover:bg-black/40">
            {UNIVERSES.map((universe) => {
                const isActive = activeUniverse === universe;
                const isAdventurers = universe === 'Adventurers';
                
                let textStyle = "text-zinc-500 hover:text-zinc-300";
                let activeIndicator = "bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,1)]";
                
                if (isAdventurers) {
                    textStyle = isActive 
                        ? "text-yellow-400 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]" 
                        : "text-yellow-600 drop-shadow-[0_0_8px_rgba(202,138,4,0.4)] hover:text-yellow-400 hover:drop-shadow-[0_0_12px_rgba(234,179,8,0.6)]";
                    activeIndicator = "bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,1)]";
                } else if (isActive) {
                    textStyle = "text-white";
                }

                return (
                    <button
                        key={universe}
                        onClick={() => handleUniverseChange(universe)}
                        className={`text-sm md:text-lg font-bold uppercase tracking-widest transition-all duration-300 relative group ${textStyle}`}
                    >
                        {universe}
                        {isActive && (
                            <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${activeIndicator}`}></span>
                        )}
                    </button>
                );
            })}
        </div>
      </div>

      {/* 2. RIGHT NAV: Categories */}
      <div 
        className={`absolute top-1/2 right-8 -translate-y-1/2 z-40 flex flex-col gap-6 pointer-events-auto transition-all duration-1000 ease-in-out ${
            isOverlayActive 
            ? 'opacity-0 pointer-events-none translate-x-10' 
            : (isIdle ? 'scale-50 opacity-10 origin-right' : 'scale-100 opacity-100 origin-right')
        }`}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
         {currentCategories.map((cat) => (
            <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`group flex items-center justify-end gap-4 transition-all py-2`}
            >
                <span className={`text-2xl font-bold tracking-tight transition-all duration-300 ${
                    activeCategory === cat ? 'text-white translate-x-0' : 'text-zinc-500 translate-x-2 opacity-50 group-hover:opacity-100 group-hover:translate-x-0'
                }`}>
                    {cat}
                </span>
                <div className={`w-4 h-4 rotate-45 border-2 transition-all duration-300 ${
                    activeCategory === cat 
                    ? 'bg-violet-500 border-violet-500 scale-100' 
                    : 'border-zinc-600 bg-transparent scale-75 group-hover:border-zinc-300'
                }`} />
            </button>
         ))}
      </div>

      {/* 3. BACKGROUND IMAGES (Render ALL works, but toggle opacity) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {WORKS.map((work) => {
            // Logic: Is this the currently selected work?
            // currentWork might be undefined if categories switch, so safe check
            const isActive = currentWork && work.id === currentWork.id;
            
            return (
                <div 
                    key={work.id}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        isActive && !isAboutMode && !isPricingMode ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                >
                    <img 
                        src={work.image} 
                        alt={work.title}
                        className="w-full h-full object-cover opacity-80" 
                    />
                </div>
            );
        })}
        
        {/* Pricing BG */}
        <div className={`absolute inset-0 transition-all duration-1000 ease-in-out z-20 ${isPricingMode ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
             <img src={PRICING_BG} alt="Pricing Background" className="w-full h-full object-cover opacity-40 blur-md scale-105" />
        </div>
        {/* About BG */}
        <div className={`absolute inset-0 transition-all duration-1000 ease-in-out z-20 ${isAboutMode ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
             <img src={ABOUT_DATA.image} alt="Profile Background" className="w-full h-full object-cover opacity-20 blur-xl scale-110 grayscale" />
        </div>

        {/* Global Overlays */}
        <div className={`absolute inset-0 z-20 bg-gradient-to-t from-black/90 via-transparent to-black/10 transition-opacity duration-1000 ${isIdle ? 'opacity-0' : 'opacity-100'}`} />
        <div className={`absolute inset-0 z-20 bg-gradient-to-r from-black/60 via-transparent to-black/20 transition-opacity duration-1000 ${isIdle ? 'opacity-0' : 'opacity-100'}`} />
        
        {/* FORCE VIGNETTE: Updated for stronger visibility. 
            Starts transparent at center, begins fading at 30%, hits 50% opacity at 60%, and pitch black at 100% (edges) */}
        <div className={`absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.5)_60%,black_100%)] transition-opacity duration-1000 ${isIdle ? 'opacity-0' : 'opacity-100'}`} />
        
        <div className={`absolute inset-0 z-20 bg-black transition-opacity duration-700 ${isOverlayActive ? 'opacity-60' : 'opacity-0'}`} />
      </div>


      {/* 4. WORK INFO */}
      <div className={`absolute bottom-12 right-12 z-30 text-right max-w-xl pointer-events-none transition-all duration-500 ease-in-out ${
          isOverlayActive 
          ? 'opacity-0 translate-y-10' 
          : (isIdle ? 'scale-50 opacity-10 origin-bottom-right' : 'scale-100 opacity-100 origin-bottom-right')
      }`}>
            {currentWork && (
                <>
                    <div className="overflow-hidden mb-2">
                        <h2 className="text-5xl md:text-7xl font-extrabold uppercase text-white/90 tracking-tighter leading-[0.9] drop-shadow-xl">
                            {currentWork.title}
                        </h2>
                    </div>
                    <div className="flex justify-end items-center gap-3">
                        <span className="h-[1px] w-12 bg-violet-500/50"></span>
                        <p className="text-violet-300 font-mono text-sm uppercase tracking-widest">
                            {currentWork.category}
                        </p>
                    </div>
                </>
            )}
            {!currentWork && (
                 <p className="text-zinc-600 uppercase tracking-widest">No Content</p>
            )}
      </div>

      {/* 5. PRICING OVERLAY */}
      <div className={`absolute inset-0 z-30 flex items-center justify-center pointer-events-none transition-all duration-500 ${
          isPricingMode ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full px-12 pointer-events-auto">
              {PRICING.map((item, idx) => (
                  <div key={item.title} className="group relative overflow-hidden border border-white/10 p-8 rounded-2xl hover:border-violet-500/50 transition-all duration-300 hover:-translate-y-2">
                      <div className="absolute inset-0 z-0">
                          <img src={item.bg} alt="Background" className="w-full h-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black/80 group-hover:bg-black/70 transition-colors duration-300" />
                      </div>
                      <div className="relative z-10">
                          <h3 className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-2 group-hover:text-violet-400 transition-colors">Tier 0{idx + 1}</h3>
                          <div className="text-4xl font-extrabold text-white mb-6">{item.title}</div>
                          <ul className="space-y-4 mb-8">
                              {item.features.map(feat => (
                                  <li key={feat} className="flex items-center gap-3 text-zinc-300 text-sm">
                                      <div className="w-1.5 h-1.5 bg-violet-500 rounded-full"></div>
                                      {feat}
                                  </li>
                              ))}
                          </ul>
                          <div className="flex items-end gap-2 border-t border-white/20 pt-6">
                              <span className="text-3xl font-bold text-white tracking-tight">{item.price}</span>
                              <span className="text-zinc-500 text-sm mb-1 uppercase tracking-wide">Starting At</span>
                          </div>
                      </div>
                  </div>
              ))}
           </div>
      </div>

      {/* 6. ABOUT OVERLAY */}
      <div className={`absolute inset-0 z-30 flex items-center justify-center pointer-events-none transition-all duration-700 ${
          isAboutMode ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
            <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl w-full px-8 pointer-events-auto">
                <div className="w-full md:w-1/2 aspect-[3/4] rounded-sm overflow-hidden border border-white/10 relative group shadow-2xl">
                    <img src={ABOUT_DATA.image} alt="Profile" className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b border-r border-yellow-500/50"></div>
                </div>
                <div className="w-full md:w-1/2 space-y-8 text-left">
                    <div>
                        <h2 className="text-5xl md:text-7xl font-extrabold uppercase text-white leading-[0.9] tracking-tighter mb-2">{ABOUT_DATA.title}</h2>
                        <h3 className="text-2xl md:text-3xl font-serif italic text-yellow-500/80">{ABOUT_DATA.subtitle}</h3>
                    </div>
                    <p className="text-zinc-300 text-lg leading-relaxed border-l-2 border-yellow-500/20 pl-6">{ABOUT_DATA.text}</p>
                    <div className="pt-4">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4 block">Core Expertise</span>
                        <div className="flex flex-wrap gap-2">
                            {["Hard Surface", "Character Design", "Procedural Texturing", "UE5", "ZBrush"].map(tech => (
                                <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase text-zinc-400">{tech}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
      </div>

      {/* 7. PROGRESS INDICATORS & COPYRIGHT */}
      {/* 
          Container is pointer-events-none so it doesn't block clicks in the middle area.
          Children (Dock) are pointer-events-auto.
      */}
      <div 
          className={`absolute bottom-0 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 pb-2 pointer-events-none transition-all duration-500 ease-in-out ${
            isOverlayActive 
            ? 'opacity-0' 
            : (isIdle ? 'scale-50 opacity-10 origin-bottom' : 'scale-100 opacity-100 origin-bottom')
          }`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
      >
          {/* Dock Pagination */}
          <div className="pointer-events-auto">
            <Dock 
                items={filteredWorks} 
                currentIndex={currentIndex} 
                onChange={setCurrentIndex} 
                className="-mb-6"
            />
          </div>

          {/* Copyright Text (Centered under Dock) */}
          <div className="text-zinc-500 text-[10px] uppercase tracking-widest font-medium text-center">
            &copy; {new Date().getFullYear()} Hallifar. All Systems Nominal.
          </div>
      </div>

    </div>
  );
};

export default WorkSlider;