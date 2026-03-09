import React, { useRef, useEffect } from 'react';
import { WorkItem } from '../types';

interface DockProps {
  items: WorkItem[];
  currentIndex: number;
  onChange: (index: number) => void;
  className?: string;
}

const Dock: React.FC<DockProps> = ({ items, currentIndex, onChange, className = "" }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  
  // We store the target width and current width for physics smoothing
  // layout: [currentWidth, targetWidth] per item
  const stateRef = useRef<Array<[number, number]>>([]);
  const mouseRef = useRef<{ x: number, y: number } | null>(null);
  const rafId = useRef<number>(0);

  // Constants
  const BASE_HEIGHT = 6; 
  const MAX_HEIGHT = 16;
  
  const DOT_BASE_WIDTH = 8;
  const ACTIVE_BASE_WIDTH = 48;
  
  const MAGNIFICATION_RANGE = 200; // Increased range for better detection
  const MAX_WIDTH_ADDITION = 24; 
  const DAMPING = 0.1; 

  const total = items.length;

  // Initialize state array if length changes
  if (stateRef.current.length !== total) {
    stateRef.current = Array(total).fill(0).map((_, i) => {
      const isCurrent = i === currentIndex;
      const w = isCurrent ? ACTIVE_BASE_WIDTH : DOT_BASE_WIDTH;
      return [w, w]; // [current, target]
    });
  }

  useEffect(() => {
    // Update targets when currentIndex changes (without mouse interaction)
    stateRef.current.forEach((val, i) => {
      const isCurrent = i === currentIndex;
      // If mouse is not hovering, reset targets immediately to base
      if (mouseRef.current === null) {
          val[1] = isCurrent ? ACTIVE_BASE_WIDTH : DOT_BASE_WIDTH;
      }
    });
  }, [currentIndex, total]);

  useEffect(() => {
    let active = true;
    const tick = () => {
        if (!active) return;
        
        let anyChanges = false;
        const mouse = mouseRef.current;

        itemsRef.current.forEach((item, i) => {
            if (!item) return;

            const isCurrent = i === currentIndex;
            const baseW = isCurrent ? ACTIVE_BASE_WIDTH : DOT_BASE_WIDTH;

            let targetW = baseW;
            
            if (mouse) {
                const rect = item.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const distX = Math.abs(mouse.x - centerX);
                const distY = Math.abs(mouse.y - centerY);
                
                // Squash Y distance to create a "pillar" of influence
                // Multiplier 0.1 (vs 0.15 previously) allows the effect to trigger from further away vertically
                const dist = Math.sqrt(
                    Math.pow(distX, 2) + 
                    Math.pow(distY * 0.1, 2) 
                );
                
                if (dist < MAGNIFICATION_RANGE) {
                    const intensity = Math.cos((dist / MAGNIFICATION_RANGE) * (Math.PI / 2));
                    targetW = baseW + (MAX_WIDTH_ADDITION * Math.max(0, intensity));
                }
            }

            const currentW = stateRef.current[i][0];
            const diff = targetW - currentW;

            if (Math.abs(diff) > 0.05) {
                anyChanges = true;
                const nextW = currentW + diff * DAMPING;
                stateRef.current[i][0] = nextW;
                
                item.style.width = `${nextW}px`;
                
                // Calculate height based on expansion progress
                const widthProgress = (nextW - baseW) / MAX_WIDTH_ADDITION;
                const safeProgress = Math.max(0, Math.min(1, widthProgress));
                const nextH = BASE_HEIGHT + ((MAX_HEIGHT - BASE_HEIGHT) * safeProgress);
                
                item.style.height = `${nextH}px`;
            } else if (currentW !== targetW) {
                 // Snap final
                 stateRef.current[i][0] = targetW;
                 item.style.width = `${targetW}px`;
                 
                 const widthProgress = (targetW - baseW) / MAX_WIDTH_ADDITION;
                 const safeProgress = Math.max(0, Math.min(1, widthProgress));
                 const snapH = BASE_HEIGHT + ((MAX_HEIGHT - BASE_HEIGHT) * safeProgress);
                 
                 item.style.height = `${snapH}px`;
            }
        });

        if (anyChanges || mouse !== null) {
            rafId.current = requestAnimationFrame(tick);
        }
    };

    tick();

    return () => {
        active = false;
        cancelAnimationFrame(rafId.current);
    }
  });

  return (
    // Increased vertical padding (py-12) to expand the invisible hit area for the mouse
    <div 
        ref={containerRef}
        className={`flex items-center gap-3 py-12 ${className}`}
        onMouseMove={(e) => { 
            mouseRef.current = { x: e.clientX, y: e.clientY }; 
        }}
        onMouseLeave={() => { mouseRef.current = null; }}
    >
      {items.map((work, i) => (
        <button
          key={work.id}
          ref={el => { itemsRef.current[i] = el; }}
          onClick={() => onChange(i)}
          aria-label={`Go to slide ${i + 1}`}
          className={`relative group rounded-full transition-colors duration-300 ${
              i === currentIndex 
              ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)]' 
              : 'bg-white/40 hover:bg-white/80'
          }`}
          style={{
              width: i === currentIndex ? `${ACTIVE_BASE_WIDTH}px` : `${DOT_BASE_WIDTH}px`,
              height: `${BASE_HEIGHT}px`,
              willChange: 'width, height'
          }}
        >
            {/* 
               Hover Thumbnail Container 
               - pointer-events-auto: Allows clicking the thumbnail to trigger the parent button onClick
               - pb-5: Creates an invisible bridge downwards so the mouse doesn't "fall" into a gap
               - bottom-full: Starts right at the top edge of the button
            */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-32 pb-5 pointer-events-auto opacity-0 scale-75 translate-y-4 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-50 flex flex-col items-center">
                
                {/* Visual Thumbnail Box */}
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)] bg-black/80 backdrop-blur-xl">
                    <img 
                        src={work.image} 
                        alt="preview" 
                        className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-50"></div>
                </div>

                {/* Arrow - Positioned absolutely within the wrapper to sit tight against the image */}
                <div className="absolute bottom-[17px] w-3 h-3 bg-black/80 rotate-45 border-r border-b border-white/20 z-10"></div>
            </div>
        </button>
      ))}
    </div>
  );
};

export default Dock;