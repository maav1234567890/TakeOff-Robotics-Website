'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

export default function TeamPage() {
  const [hoveredPanel, setHoveredPanel] = useState<string | null>(null);

  const teams = [
    { id: 'technical', name: 'TECHNICAL', color: '#ED1C24', description: 'Focuses on hardware design, electrical systems, and software integration for our robotics projects.' },
    { id: 'discovery', name: 'DISCOVERY', color: '#001D3D', description: 'Explores emerging technologies and conducts R&D to find innovative engineering solutions.' },
    { id: 'outreach', name: 'OUTREACH', color: '#8B864E', description: 'Connects with the community and local schools to promote STEM education and robotics.' },
    { id: 'marketing', name: 'MARKETING', color: '#2D6A4F', description: 'Manages brand identity, social media presence, and communications for the Takeoff program.' }
  ];

  // Shared slant math for continuous lines
  const slants = {
    top: 55,
    center: 50,
    bottom: 45,
    left: 52,
    right: 48
  };

  const getClipPath = (index: number) => {
    switch(index) {
      case 0: return `polygon(0 0, ${slants.top}% 0, ${slants.center}% ${slants.center}%, 0 ${slants.left}%)`;
      case 1: return `polygon(${slants.top}% 0, 100% 0, 100% ${slants.right}%, ${slants.center}% ${slants.center}%)`;
      case 2: return `polygon(0 ${slants.left}%, ${slants.center}% ${slants.center}%, ${slants.bottom}% 100%, 0 100%)`;
      case 3: return `polygon(${slants.center}% ${slants.center}%, 100% ${slants.right}%, 100% 100%, ${slants.bottom}% 100%)`;
      default: return '';
    }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden font-sans">
      
      {/* 1. HEADER */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <nav className="flex justify-between items-center py-3 px-6 bg-[#004E89] border-b-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center space-x-4">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-black bg-white">
              <Image src="/TakeOfflogo.png" alt="Logo" fill className="object-contain p-1" />
            </div>
            <span className="text-white font-black text-2xl tracking-tighter uppercase italic">TAKEOFF TEAMS</span>
          </div>
        </nav>
      </div>

      {/* 2. THE QUADRANT GRID */}
      <div className="relative w-full h-screen">
        {teams.map((team, index) => (
          <div key={team.id} className="absolute inset-0">
            <motion.div
              className="absolute inset-0 cursor-pointer"
              style={{
                backgroundColor: team.color,
                clipPath: getClipPath(index),
                zIndex: hoveredPanel === team.id ? 30 : 10,
              }}
              onHoverStart={() => setHoveredPanel(team.id)}
              onHoverEnd={() => setHoveredPanel(null)}
              animate={{
                scale: hoveredPanel === team.id ? 1.02 : 1,
                filter: hoveredPanel && hoveredPanel !== team.id ? 'brightness(0.5) saturate(0.3)' : 'brightness(1) saturate(1)',
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* WHITE GUTTER LINES */}
              <div className="absolute inset-0 border-[4px] border-white pointer-events-none opacity-30" />

              {/* SECTION LABELS (Static in corners) */}
              <div className={`absolute ${index < 2 ? 'top-32' : 'bottom-32'} ${index % 2 === 0 ? 'left-8' : 'right-8'} z-40`}>
                <div className="bg-white border-4 border-black px-6 py-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="font-black text-xl md:text-3xl text-black tracking-tighter uppercase italic">{team.name}</h3>
                </div>
              </div>

              {/* HOVER POPUP (Localized to quadrant center) */}
              <AnimatePresence>
                {hoveredPanel === team.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    // This logic nudges the popup into the visual center of the quadrant
                    className={`absolute z-50 w-full max-w-[300px] pointer-events-none
                      ${index === 0 ? 'top-[30%] left-[25%]' : ''}
                      ${index === 1 ? 'top-[30%] left-[75%]' : ''}
                      ${index === 2 ? 'top-[70%] left-[25%]' : ''}
                      ${index === 3 ? 'top-[70%] left-[75%]' : ''}
                      -translate-x-1/2 -translate-y-1/2`}
                  >
                    <div className="bg-white border-8 border-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] pointer-events-auto">
                      <h4 className="font-black text-2xl mb-2 text-[#ED1C24] uppercase italic underline decoration-black underline-offset-4">
                        {team.name}
                      </h4>
                      <p className="text-black font-bold text-lg leading-tight uppercase">
                        {team.description}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        ))}

        {/* 3. CENTER SUBTEAMS BOX (Fixed Z-index) */}
        <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-none">
           <div className="bg-white border-[6px] border-black px-10 py-5 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
              <h1 className="font-black text-4xl md:text-6xl text-black tracking-tighter italic uppercase">
                SUBTEAMS
              </h1>
           </div>
        </div>
      </div>

      {/* 4. RTB BUTTON */}
      <div className="fixed bottom-8 left-8 z-50">
        <motion.a
          href="/"
          whileHover={{ x: 10 }}
          className="bg-black text-white border-4 border-black px-6 py-3 font-black text-xl shadow-[8px_8px_0px_0px_#ED1C24] uppercase italic"
        >
          ← Home
        </motion.a>
      </div>
    </div>
  );
}