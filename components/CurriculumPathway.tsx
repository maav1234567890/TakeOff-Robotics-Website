'use client';
import Image from 'next/image';

export default function CleanExpandedTrajectory() {
  // --- TITLE CONTROL ---
  const titleConfig = {
    fontSize: 84,
    x: 50,
    y: 100,
    glowSize: 400,
    glowOpacity: 0.1
  };

  // --- EARTH CONTROL ---
  const earthConfig = {
    size: 400, 
    x: 50,
    y: 400 
  };

  // --- PLANETS CONTROL CENTER ---
  const planetsConfig = [
    { 
      id: 'mars', 
      image: '/planets/mars.png', 
      size: 260, 
      x: 13, 
      y: 950,
      side: 'right', 
      subtitle: 'Phase 1: Design & CAD',
      description: 'Learn the basics of 3D modeling in Onshape. We focus on Design for Manufacturing (DFM) so your parts actually work when you try to build them.',
      textConfig: { subtitleSize: 16, descSize: 18, textWidth: 320 }
    },
    { 
      id: 'neptune', 
      image: '/planets/neptune.png', 
      size: 260, 
      x: 82, 
      y: 1470,
      side: 'left', 
      subtitle: 'Phase 2: Coding & Logic',
      description: 'Get comfortable with C++ and the Arduino IDE. We teach you how to write the logic that controls your motors and sensors to make your robot move.',
      textConfig: { subtitleSize: 16, descSize: 18, textWidth: 320 }
    },
    { 
      id: 'saturn', 
      image: '/planets/saturn2.png', 
      size: 440, 
      x: 15, 
      y: 1970,
      side: 'right',
      subtitle: 'Phase 3: Circuits and Electrical Wiring',
      description: 'Learn how to wire your robot. We cover ESP32 pinouts, connecting sensors, and using motor drivers to handle the power your robot needs to move.',
      textConfig: { subtitleSize: 16, descSize: 18, textWidth: 320 }
    },
    { 
      id: 'jupiter', 
      image: '/planets/jupiter1.png', 
      size: 500, 
      x: 85, 
      y: 2500,
      side: 'left',
      subtitle: 'Phase 4: Printing & Assembly',
      description: 'Time to get hands-on. You will 3D print your custom parts and assemble everything together, focusing on solid mechanical connections and clean wiring.',
      textConfig: { subtitleSize: 16, descSize: 18, textWidth: 320 }
    },
    { 
      id: 'sun', 
      image: '/planets/sun2.png', 
      size: 650, 
      x: 50, 
      y: 3100,
      side: 'center', 
      subtitle: 'Phase 5: Semester Competition',
      description: 'You will finally be able to test out your robot in an end-of-semester competition. Put your design, code, and build to the test against other teams.',
      textConfig: { subtitleSize: 20, descSize: 22, textWidth: 400 }
    },
  ];

  // --- PATH CONTROL ---
  const pathConfig = {
    x: 50,
    y: 180,
    width: 100,
    height: 2800 
  };

  const snakePath = `
    M 50,400 
    C 50,500 10,600 10,800 
    C 10,1000 90,1100 90,1300 
    C 90,1500 10,1600 10,1800 
    C 10,2000 90,2100 90,2300 
    C 90,2500 50,2650 50,2800
  `;

  return (
    <div className="relative w-full bg-[#020617] py-20 min-h-screen">
      <div className="relative w-full h-[3800px] max-w-7xl mx-auto px-4 font-sans">
        
        {/* --- TITLE --- */}
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30"
          style={{ left: `${titleConfig.x}%`, top: `${titleConfig.y}px` }}
        >
          <h2 className="relative z-10 font-black text-[#22d3ee] uppercase italic tracking-tighter whitespace-nowrap drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]"
            style={{ fontSize: `${titleConfig.fontSize}px` }}>
            Mission Trajectory
          </h2>
        </div>

        {/* --- TRAJECTORY SVG --- */}
        <div 
          className="absolute transform -translate-x-1/2 pointer-events-none z-10"
          style={{ left: `${pathConfig.x}%`, top: `${pathConfig.y}px`, width: `${pathConfig.width}%`, height: `${pathConfig.height}px` }}
        >
          <svg className="w-full h-full" viewBox="0 0 100 2800" preserveAspectRatio="none">
            <path d={snakePath} fill="none" stroke="#22d3ee" strokeWidth="0.4" strokeDasharray="4 8" strokeOpacity="0.6" />
          </svg>
        </div>

        {/* --- EARTH UNIT --- */}
        <div 
          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20"
          style={{ left: `${earthConfig.x}%`, top: `${earthConfig.y}px` }}
        >
          <div style={{ width: `${earthConfig.size}px`, height: `${earthConfig.size}px` }} className="relative drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]">
            <Image src="/planets/earth1.png" alt="Earth" fill className="object-contain" />
          </div>
          <span className="text-cyan-400 font-bold tracking-[0.5em] uppercase text-sm mt-6">Launch Site: Earth</span>
        </div>

        {/* --- PLANETS UNITS --- */}
        {planetsConfig.map((planet) => (
          <div 
            key={planet.id}
            className={`absolute transform -translate-y-1/2 z-20 flex items-center ${
                planet.id === 'sun' ? 'flex-col -translate-x-1/2' : 
                planet.side === 'left' ? 'flex-row-reverse -translate-x-full' : 'flex-row'
            } gap-4`}
            style={{ 
                left: `${planet.x}%`, 
                top: `${planet.y}px`,
                marginLeft: planet.id === 'sun' ? '0' : planet.side === 'right' ? `-${planet.size / 2}px` : `${planet.size / 2}px`
            }}
          >
            {/* Planet Image */}
            <div style={{ width: `${planet.size}px`, height: `${planet.size}px` }} className="relative flex-shrink-0 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              <Image src={planet.image} alt={planet.id} fill className="object-contain" />
            </div>
            
            {/* Text Content */}
            <div 
              className={`flex flex-col ${
                  planet.id === 'sun' ? 'items-center text-center -translate-y-32' : 
                  planet.side === 'left' ? 'items-end text-right' : 'items-start text-left'
              } ${planet.id === 'jupiter' ? 'mr-[-60px]' : ''}`} // Added negative margin for Phase 4 (Jupiter)
              style={{ 
                width: `${planet.textConfig.textWidth}px`,
                textShadow: '0 2px 4px rgba(0,0,0,0.5)' 
              }}
            >
              <h4 className="text-[#22d3ee] font-black uppercase tracking-widest mb-2" 
                  style={{ fontSize: `${planet.textConfig.subtitleSize}px` }}>
                {planet.subtitle}
              </h4>
              <p className="text-white font-medium leading-snug opacity-90" 
                 style={{ fontSize: `${planet.textConfig.descSize}px` }}>
                {planet.description}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}