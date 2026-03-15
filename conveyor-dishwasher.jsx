import { useState } from "react";

const VIEWS = ["Side Cross-Section", "Top-Down Layout", "Water Flow System", "Cabinet Detail"];

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0d1117;
    font-family: 'DM Sans', sans-serif;
    color: #c9d1d9;
  }

  .app {
    min-height: 100vh;
    background: #0d1117;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 32px 16px;
  }

  .header {
    text-align: center;
    margin-bottom: 36px;
  }

  .header h1 {
    font-family: 'Space Mono', monospace;
    font-size: 13px;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #58a6ff;
    margin-bottom: 8px;
  }

  .header h2 {
    font-size: 26px;
    font-weight: 300;
    color: #e6edf3;
    letter-spacing: -0.02em;
  }

  .tabs {
    display: flex;
    gap: 4px;
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 10px;
    padding: 4px;
    margin-bottom: 28px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .tab {
    font-family: 'Space Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 8px 16px;
    border-radius: 7px;
    border: none;
    background: transparent;
    color: #8b949e;
    cursor: pointer;
    transition: all 0.2s;
  }

  .tab:hover { color: #c9d1d9; background: #21262d; }

  .tab.active {
    background: #1f6feb;
    color: #fff;
  }

  .diagram-card {
    background: #161b22;
    border: 1px solid #30363d;
    border-radius: 14px;
    padding: 32px;
    width: 100%;
    max-width: 860px;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .diagram-title {
    font-family: 'Space Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #58a6ff;
    margin-bottom: 4px;
  }

  .diagram-desc {
    font-size: 13px;
    color: #8b949e;
    margin-bottom: 24px;
    line-height: 1.6;
  }

  svg text {
    font-family: 'Space Mono', monospace;
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid #21262d;
  }

  .legend-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-family: 'Space Mono', monospace;
    color: #8b949e;
  }

  .legend-dot {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    flex-shrink: 0;
  }
`;

function SideCrossSection() {
  return (
    <svg viewBox="0 0 800 360" width="100%" style={{display:'block'}}>
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1c2128" strokeWidth="0.5"/>
        </pattern>
        <linearGradient id="wash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1f6feb" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#1f6feb" stopOpacity="0.05"/>
        </linearGradient>
        <linearGradient id="dry" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3fb950" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#3fb950" stopOpacity="0.05"/>
        </linearGradient>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#58a6ff"/>
        </marker>
        <marker id="arrg" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#3fb950"/>
        </marker>
        <marker id="arro" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#d29922"/>
        </marker>
      </defs>

      <rect width="800" height="360" fill="#0d1117"/>
      <rect width="800" height="360" fill="url(#grid)"/>

      {/* COUNTER BASE */}
      <rect x="40" y="290" width="720" height="30" rx="2" fill="#21262d" stroke="#30363d" strokeWidth="1"/>
      <text x="400" y="310" fill="#444d56" fontSize="9" textAnchor="middle" letterSpacing="1">COUNTER SURFACE</text>

      {/* CABINET (right - storage) */}
      <rect x="560" y="100" width="180" height="190" rx="4" fill="#161b22" stroke="#3fb950" strokeWidth="1.5" strokeDasharray="5 3"/>
      <rect x="560" y="100" width="180" height="190" rx="4" fill="url(#dry)"/>
      <text x="650" y="122" fill="#3fb950" fontSize="9" textAnchor="middle" letterSpacing="1.5">STORAGE CABINET</text>

      {/* Dish slots in cabinet */}
      {[150,170,190,210,230,250,270].map((y, i) => (
        <g key={i}>
          <line x1="575" x2="725" y1={y} y2={y} stroke="#3fb950" strokeWidth="0.5" strokeOpacity="0.4"/>
          <rect x="590" y={y-14} width="2" height="12" rx="1" fill="#3fb950" fillOpacity="0.6"/>
          <rect x="600" y={y-14} width="2" height="12" rx="1" fill="#3fb950" fillOpacity="0.6"/>
          <rect x="610" y={y-14} width="2" height="12" rx="1" fill="#3fb950" fillOpacity="0.6"/>
        </g>
      ))}

      {/* Vent slits on cabinet */}
      {[0,1,2,3,4].map(i => (
        <rect key={i} x={722} y={130 + i*15} width="12" height="4" rx="2" fill="#3fb950" fillOpacity="0.4"/>
      ))}
      <text x="742" y="160" fill="#3fb950" fontSize="8" letterSpacing="1">VENT</text>

      {/* WASH TUNNEL */}
      <rect x="200" y="120" width="340" height="170" rx="4" fill="url(#wash)" stroke="#1f6feb" strokeWidth="1.5"/>
      <text x="370" y="142" fill="#58a6ff" fontSize="9" textAnchor="middle" letterSpacing="1.5">WASH TUNNEL</text>

      {/* Spray zones */}
      {/* Pre-rinse */}
      <rect x="210" y="150" width="90" height="120" rx="3" fill="#1f6feb" fillOpacity="0.12" stroke="#1f6feb" strokeWidth="0.8" strokeDasharray="3 2"/>
      <text x="255" y="167" fill="#79c0ff" fontSize="7.5" textAnchor="middle">PRE-RINSE</text>
      {/* spray droplets */}
      {[220,235,250,265,280].map((x,i) => (
        <g key={i}>
          <line x1={x} y1="185" x2={x-4} y2="175" stroke="#79c0ff" strokeWidth="1" strokeOpacity="0.5"/>
          <line x1={x} y1="210" x2={x+3} y2="200" stroke="#79c0ff" strokeWidth="1" strokeOpacity="0.5"/>
        </g>
      ))}

      {/* Wash */}
      <rect x="310" y="150" width="110" height="120" rx="3" fill="#1f6feb" fillOpacity="0.2" stroke="#1f6feb" strokeWidth="0.8" strokeDasharray="3 2"/>
      <text x="365" y="167" fill="#79c0ff" fontSize="7.5" textAnchor="middle">HOT WASH</text>
      {[320,335,350,365,380,395].map((x,i) => (
        <g key={i}>
          <line x1={x} y1="180" x2={x+3} y2="170" stroke="#58a6ff" strokeWidth="1.2" strokeOpacity="0.7"/>
          <line x1={x} y1="210" x2={x-3} y2="200" stroke="#58a6ff" strokeWidth="1.2" strokeOpacity="0.7"/>
          <line x1={x} y1="240" x2={x+2} y2="230" stroke="#58a6ff" strokeWidth="1.2" strokeOpacity="0.7"/>
        </g>
      ))}

      {/* Final rinse */}
      <rect x="430" y="150" width="100" height="120" rx="3" fill="#1f6feb" fillOpacity="0.12" stroke="#1f6feb" strokeWidth="0.8" strokeDasharray="3 2"/>
      <text x="480" y="167" fill="#79c0ff" fontSize="7.5" textAnchor="middle">CLEAN RINSE</text>
      {[440,455,470,485,500,515].map((x,i) => (
        <g key={i}>
          <line x1={x} y1="185" x2={x-2} y2="175" stroke="#79c0ff" strokeWidth="1" strokeOpacity="0.6"/>
          <line x1={x} y1="215" x2={x+2} y2="205" stroke="#79c0ff" strokeWidth="1" strokeOpacity="0.6"/>
        </g>
      ))}

      {/* CONVEYOR BELT */}
      <rect x="60" y="272" width="680" height="14" rx="7" fill="#21262d" stroke="#30363d" strokeWidth="1.5"/>
      {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => (
        <rect key={i} x={70 + i*38} y="274" width="20" height="10" rx="3" fill="#30363d" stroke="#484f58" strokeWidth="0.5"/>
      ))}
      <text x="400" y="269" fill="#484f58" fontSize="8" textAnchor="middle" letterSpacing="1">CONVEYOR BELT</text>

      {/* Dishes on belt */}
      {/* Dirty dish */}
      <ellipse cx="130" cy="268" rx="22" ry="6" fill="none" stroke="#d29922" strokeWidth="1.5"/>
      <line x1="130" y1="262" x2="130" y2="245" stroke="#d29922" strokeWidth="1"/>
      <text x="130" y="240" fill="#d29922" fontSize="8" textAnchor="middle">DIRTY</text>

      {/* Clean dish at exit */}
      <ellipse cx="540" cy="268" rx="22" ry="6" fill="none" stroke="#3fb950" strokeWidth="1.5"/>
      <line x1="540" y1="262" x2="540" y2="245" stroke="#3fb950" strokeWidth="1"/>
      <text x="540" y="240" fill="#3fb950" fontSize="8" textAnchor="middle">CLEAN</text>

      {/* INPUT SLOT */}
      <rect x="60" y="200" width="130" height="70" rx="4" fill="#161b22" stroke="#d29922" strokeWidth="1.5"/>
      <text x="125" y="220" fill="#d29922" fontSize="9" textAnchor="middle" letterSpacing="1">INPUT</text>
      {/* Flap lines */}
      <line x1="75" y1="240" x2="175" y2="240" stroke="#d29922" strokeWidth="0.8" strokeOpacity="0.5"/>
      <line x1="75" y1="250" x2="175" y2="250" stroke="#d29922" strokeWidth="0.8" strokeOpacity="0.5"/>
      <text x="125" y="265" fill="#d29922" fontSize="7" textAnchor="middle">DOUBLE FLAP</text>

      {/* DRY ZONE */}
      <rect x="545" y="200" width="80" height="70" rx="4" fill="#161b22" stroke="#d29922" strokeWidth="1" strokeDasharray="4 2"/>
      <text x="585" y="218" fill="#d29922" fontSize="8" textAnchor="middle" letterSpacing="1">DRYING</text>
      <text x="585" y="230" fill="#d29922" fontSize="8" textAnchor="middle" letterSpacing="1">ZONE</text>
      {/* hot air lines */}
      {[-10,-4,2,8].map((offset,i) => (
        <path key={i} d={`M${575+offset*1.5},255 Q${578+offset},248 ${575+offset*1.5},241`} fill="none" stroke="#d29922" strokeWidth="1" strokeOpacity="0.5"/>
      ))}

      {/* DIRECTION ARROWS */}
      <line x1="175" y1="280" x2="195" y2="280" stroke="#58a6ff" strokeWidth="1.5" markerEnd="url(#arr)"/>
      <line x1="540" y1="280" x2="555" y2="280" stroke="#58a6ff" strokeWidth="1.5" markerEnd="url(#arr)"/>

      {/* LABEL LINES */}
      {/* Section labels */}
      <text x="40" y="95" fill="#58a6ff" fontSize="10" letterSpacing="1.5">SIDE CROSS-SECTION VIEW</text>
      <line x1="40" y1="100" x2="760" y2="100" stroke="#21262d" strokeWidth="1"/>

      {/* Flow arrow */}
      <text x="400" y="60" fill="#484f58" fontSize="9" textAnchor="middle" letterSpacing="2">DISH TRAVEL DIRECTION →</text>
      <line x1="140" y1="70" x2="730" y2="70" stroke="#484f58" strokeWidth="1" strokeDasharray="6 3" markerEnd="url(#arr)"/>

    </svg>
  );
}

function TopDownLayout() {
  return (
    <svg viewBox="0 0 800 400" width="100%" style={{display:'block'}}>
      <defs>
        <pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1c2128" strokeWidth="0.5"/>
        </pattern>
        <marker id="arr2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#58a6ff"/>
        </marker>
      </defs>
      <rect width="800" height="400" fill="#0d1117"/>
      <rect width="800" height="400" fill="url(#grid2)"/>

      <text x="40" y="38" fill="#58a6ff" fontSize="10" letterSpacing="1.5">TOP-DOWN LAYOUT VIEW</text>
      <line x1="40" y1="44" x2="760" y2="44" stroke="#21262d" strokeWidth="1"/>

      {/* COUNTER OUTLINE */}
      <rect x="40" y="80" width="720" height="240" rx="6" fill="#161b22" stroke="#30363d" strokeWidth="1.5"/>
      <text x="400" y="72" fill="#484f58" fontSize="8" textAnchor="middle" letterSpacing="2">COUNTER FOOTPRINT</text>

      {/* INPUT ZONE */}
      <rect x="55" y="95" width="110" height="210" rx="4" fill="#d29922" fillOpacity="0.08" stroke="#d29922" strokeWidth="1.5"/>
      <text x="110" y="115" fill="#d29922" fontSize="9" textAnchor="middle">INPUT</text>
      <text x="110" y="128" fill="#d29922" fontSize="9" textAnchor="middle">ZONE</text>

      {/* Loading tray indicator */}
      <rect x="68" y="140" width="84" height="130" rx="3" fill="#d29922" fillOpacity="0.05" stroke="#d29922" strokeWidth="0.5" strokeDasharray="3 2"/>
      <text x="110" y="205" fill="#d29922" fontSize="7" textAnchor="middle">LOAD</text>
      <text x="110" y="216" fill="#d29922" fontSize="7" textAnchor="middle">AREA</text>

      {/* PRE-RINSE */}
      <rect x="175" y="95" width="120" height="210" rx="4" fill="#1f6feb" fillOpacity="0.1" stroke="#1f6feb" strokeWidth="1" strokeDasharray="4 2"/>
      <text x="235" y="115" fill="#79c0ff" fontSize="9" textAnchor="middle">PRE-RINSE</text>
      {/* spray nozzles top */}
      {[190, 215, 240, 265, 280].map((x,i) => (
        <circle key={i} cx={x} cy="100" r="4" fill="#1f6feb" fillOpacity="0.5"/>
      ))}
      {/* spray nozzles bottom */}
      {[190, 215, 240, 265, 280].map((x,i) => (
        <circle key={i} cx={x} cy="300" r="4" fill="#1f6feb" fillOpacity="0.5"/>
      ))}
      <text x="235" y="210" fill="#1f6feb" fontSize="8" textAnchor="middle">grey</text>
      <text x="235" y="222" fill="#1f6feb" fontSize="8" textAnchor="middle">water</text>

      {/* HOT WASH */}
      <rect x="305" y="95" width="160" height="210" rx="4" fill="#1f6feb" fillOpacity="0.18" stroke="#1f6feb" strokeWidth="1.5"/>
      <text x="385" y="115" fill="#58a6ff" fontSize="9" textAnchor="middle">HOT WASH</text>
      {/* nozzle grid */}
      {[320, 345, 370, 395, 420, 450].map((x,i) => (
        <g key={i}>
          <circle cx={x} cy="100" r="4" fill="#1f6feb" fillOpacity="0.7"/>
          <circle cx={x} cy="300" r="4" fill="#1f6feb" fillOpacity="0.7"/>
        </g>
      ))}
      <text x="385" y="205" fill="#58a6ff" fontSize="8" textAnchor="middle">DETERGENT</text>
      <text x="385" y="217" fill="#58a6ff" fontSize="8" textAnchor="middle">+ HOT H₂O</text>

      {/* CLEAN RINSE */}
      <rect x="475" y="95" width="120" height="210" rx="4" fill="#1f6feb" fillOpacity="0.1" stroke="#1f6feb" strokeWidth="1" strokeDasharray="4 2"/>
      <text x="535" y="115" fill="#79c0ff" fontSize="9" textAnchor="middle">CLEAN RINSE</text>
      {[490, 515, 540, 565, 580].map((x,i) => (
        <g key={i}>
          <circle key={i} cx={x} cy="100" r="4" fill="#1f6feb" fillOpacity="0.5"/>
          <circle key={i} cx={x} cy="300" r="4" fill="#1f6feb" fillOpacity="0.5"/>
        </g>
      ))}
      <text x="535" y="210" fill="#79c0ff" fontSize="8" textAnchor="middle">fresh</text>
      <text x="535" y="222" fill="#79c0ff" fontSize="8" textAnchor="middle">water</text>

      {/* DRY ZONE */}
      <rect x="605" y="95" width="65" height="210" rx="4" fill="#d29922" fillOpacity="0.08" stroke="#d29922" strokeWidth="1" strokeDasharray="3 2"/>
      <text x="637" y="120" fill="#d29922" fontSize="8" textAnchor="middle">DRY</text>

      {/* CABINET */}
      <rect x="678" y="95" width="75" height="210" rx="4" fill="#3fb950" fillOpacity="0.08" stroke="#3fb950" strokeWidth="1.5"/>
      <text x="715" y="115" fill="#3fb950" fontSize="9" textAnchor="middle">CABINET</text>
      {/* Slot lines */}
      {[140,160,180,200,220,240,260,280].map((y,i) => (
        <line key={i} x1="685" x2="747" y1={y} y2={y} stroke="#3fb950" strokeWidth="0.5" strokeOpacity="0.4"/>
      ))}

      {/* BELT - center line */}
      <line x1="55" y1="200" x2="740" y2="200" stroke="#484f58" strokeWidth="2" strokeDasharray="8 4" markerEnd="url(#arr2)"/>
      <text x="400" y="360" fill="#484f58" fontSize="8" textAnchor="middle" letterSpacing="2">CONVEYOR CENTER LINE →</text>

      {/* Dimensions */}
      <line x1="40" y1="340" x2="760" y2="340" stroke="#30363d" strokeWidth="1"/>
      <line x1="40" y1="334" x2="40" y2="346" stroke="#30363d" strokeWidth="1"/>
      <line x1="760" y1="334" x2="760" y2="346" stroke="#30363d" strokeWidth="1"/>
      <text x="400" y="356" fill="#484f58" fontSize="8" textAnchor="middle">~180 cm TOTAL LENGTH</text>

      <line x1="770" y1="80" x2="770" y2="320" stroke="#30363d" strokeWidth="1"/>
      <line x1="764" y1="80" x2="776" y2="80" stroke="#30363d" strokeWidth="1"/>
      <line x1="764" y1="320" x2="776" y2="320" stroke="#30363d" strokeWidth="1"/>
      <text x="790" y="205" fill="#484f58" fontSize="8" textAnchor="middle" transform="rotate(90 790 205)">~60 cm DEPTH</text>
    </svg>
  );
}

function WaterFlowSystem() {
  return (
    <svg viewBox="0 0 800 420" width="100%" style={{display:'block'}}>
      <defs>
        <pattern id="grid3" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1c2128" strokeWidth="0.5"/>
        </pattern>
        <marker id="arrb" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#58a6ff"/>
        </marker>
        <marker id="arrg2" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#3fb950"/>
        </marker>
        <marker id="arro2" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#d29922"/>
        </marker>
        <marker id="arrr" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="#f85149"/>
        </marker>
      </defs>
      <rect width="800" height="420" fill="#0d1117"/>
      <rect width="800" height="420" fill="url(#grid3)"/>

      <text x="40" y="38" fill="#58a6ff" fontSize="10" letterSpacing="1.5">WATER FLOW & GREY-WATER RECIRCULATION DIAGRAM</text>
      <line x1="40" y1="44" x2="760" y2="44" stroke="#21262d" strokeWidth="1"/>

      {/* NODES */}
      {/* Mains supply */}
      <rect x="340" y="60" width="120" height="44" rx="6" fill="#21262d" stroke="#3fb950" strokeWidth="1.5"/>
      <text x="400" y="78" fill="#3fb950" fontSize="9" textAnchor="middle" letterSpacing="1">MAINS SUPPLY</text>
      <text x="400" y="92" fill="#3fb950" fontSize="8" textAnchor="middle">FRESH WATER</text>

      {/* Hot water heater */}
      <rect x="80" y="60" width="120" height="44" rx="6" fill="#21262d" stroke="#d29922" strokeWidth="1.5"/>
      <text x="140" y="78" fill="#d29922" fontSize="9" textAnchor="middle" letterSpacing="1">HEATER</text>
      <text x="140" y="92" fill="#d29922" fontSize="8" textAnchor="middle">INLINE ELEMENT</text>

      {/* Pre-rinse zone */}
      <rect x="60" y="190" width="140" height="50" rx="6" fill="#21262d" stroke="#1f6feb" strokeWidth="1.5"/>
      <text x="130" y="210" fill="#79c0ff" fontSize="9" textAnchor="middle">PRE-RINSE ZONE</text>
      <text x="130" y="226" fill="#79c0ff" fontSize="8" textAnchor="middle">grey water</text>

      {/* Wash zone */}
      <rect x="290" y="190" width="140" height="50" rx="6" fill="#21262d" stroke="#1f6feb" strokeWidth="2"/>
      <text x="360" y="210" fill="#58a6ff" fontSize="9" textAnchor="middle">HOT WASH ZONE</text>
      <text x="360" y="226" fill="#58a6ff" fontSize="8" textAnchor="middle">detergent + hot water</text>

      {/* Rinse zone */}
      <rect x="530" y="190" width="140" height="50" rx="6" fill="#21262d" stroke="#1f6feb" strokeWidth="1.5"/>
      <text x="600" y="210" fill="#79c0ff" fontSize="9" textAnchor="middle">CLEAN RINSE ZONE</text>
      <text x="600" y="226" fill="#79c0ff" fontSize="8" textAnchor="middle">fresh water</text>

      {/* Grey water tank */}
      <rect x="60" y="320" width="140" height="60" rx="6" fill="#21262d" stroke="#484f58" strokeWidth="1.5"/>
      <text x="130" y="342" fill="#8b949e" fontSize="9" textAnchor="middle">GREY WATER</text>
      <text x="130" y="356" fill="#8b949e" fontSize="9" textAnchor="middle">HOLDING TANK</text>
      <text x="130" y="370" fill="#484f58" fontSize="8" textAnchor="middle">filtered + stored</text>

      {/* Waste drain */}
      <rect x="290" y="320" width="140" height="60" rx="6" fill="#21262d" stroke="#f85149" strokeWidth="1.5"/>
      <text x="360" y="346" fill="#f85149" fontSize="9" textAnchor="middle">WASTE DRAIN</text>
      <text x="360" y="362" fill="#f85149" fontSize="8" textAnchor="middle">soiled wash water</text>
      <text x="360" y="374" fill="#484f58" fontSize="7" textAnchor="middle">→ municipal drain</text>

      {/* Detergent */}
      <rect x="530" y="320" width="140" height="60" rx="6" fill="#21262d" stroke="#a371f7" strokeWidth="1.5"/>
      <text x="600" y="342" fill="#a371f7" fontSize="9" textAnchor="middle">DETERGENT</text>
      <text x="600" y="358" fill="#a371f7" fontSize="9" textAnchor="middle">DOSING UNIT</text>
      <text x="600" y="372" fill="#484f58" fontSize="7" textAnchor="middle">auto-dose cartridge</text>

      {/* FLOW LINES */}
      {/* Mains → Heater */}
      <line x1="340" y1="82" x2="200" y2="82" stroke="#3fb950" strokeWidth="1.5" markerEnd="url(#arrg2)"/>
      {/* Mains → Rinse zone */}
      <line x1="460" y1="82" x2="600" y2="82" stroke="#3fb950" strokeWidth="1.5"/>
      <line x1="600" y1="82" x2="600" y2="190" stroke="#3fb950" strokeWidth="1.5" markerEnd="url(#arrg2)"/>

      {/* Heater → Wash zone */}
      <line x1="140" y1="104" x2="140" y2="160" stroke="#d29922" strokeWidth="1.5"/>
      <line x1="140" y1="160" x2="360" y2="160" stroke="#d29922" strokeWidth="1.5"/>
      <line x1="360" y1="160" x2="360" y2="190" stroke="#d29922" strokeWidth="1.5" markerEnd="url(#arro2)"/>

      {/* Rinse → Grey water tank (rinse water feeds pre-rinse) */}
      <line x1="600" y1="240" x2="600" y2="290" stroke="#58a6ff" strokeWidth="1.5"/>
      <line x1="600" y1="290" x2="130" y2="290" stroke="#58a6ff" strokeWidth="1.5"/>
      <line x1="130" y1="290" x2="130" y2="320" stroke="#58a6ff" strokeWidth="1.5" markerEnd="url(#arrb)"/>
      <text x="370" y="283" fill="#58a6ff" fontSize="7.5" textAnchor="middle">RINSE WATER → GREY TANK (next cycle pre-rinse)</text>

      {/* Grey tank → Pre-rinse */}
      <line x1="130" y1="320" x2="130" y2="240" stroke="#484f58" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#arrb)"/>

      {/* Pre-rinse → waste */}
      <line x1="200" y1="215" x2="290" y2="350" stroke="#f85149" strokeWidth="1" strokeDasharray="4 2" markerEnd="url(#arrr)"/>

      {/* Wash → waste */}
      <line x1="360" y1="240" x2="360" y2="320" stroke="#f85149" strokeWidth="1.5" markerEnd="url(#arrr)"/>

      {/* Detergent → Wash */}
      <line x1="600" y1="320" x2="600" y2="280" stroke="#a371f7" strokeWidth="1" strokeDasharray="3 2"/>
      <line x1="600" y1="280" x2="430" y2="215" stroke="#a371f7" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#arrb)"/>

      {/* Heater annotation */}
      <line x1="140" y1="104" x2="140" y2="190" stroke="#d29922" strokeWidth="1.5" markerEnd="url(#arro2)"/>

      {/* EFFICIENCY NOTE */}
      <rect x="290" y="58" width="40" height="20" rx="4" fill="#1f6feb" fillOpacity="0.2" stroke="#1f6feb" strokeWidth="1"/>
      <text x="310" y="72" fill="#58a6ff" fontSize="8" textAnchor="middle">~60%</text>
      <text x="256" y="72" fill="#484f58" fontSize="7">REUSE</text>
    </svg>
  );
}

function CabinetDetail() {
  return (
    <svg viewBox="0 0 800 420" width="100%" style={{display:'block'}}>
      <defs>
        <pattern id="grid4" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1c2128" strokeWidth="0.5"/>
        </pattern>
        <linearGradient id="woodgrain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#21262d"/>
          <stop offset="50%" stopColor="#1c2128"/>
          <stop offset="100%" stopColor="#21262d"/>
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="#0d1117"/>
      <rect width="800" height="420" fill="url(#grid4)"/>

      <text x="40" y="38" fill="#58a6ff" fontSize="10" letterSpacing="1.5">STORAGE CABINET — FRONT & SIDE DETAIL</text>
      <line x1="40" y1="44" x2="760" y2="44" stroke="#21262d" strokeWidth="1"/>

      {/* ===== FRONT VIEW ===== */}
      <text x="220" y="68" fill="#484f58" fontSize="8" textAnchor="middle" letterSpacing="2">FRONT VIEW</text>

      {/* Cabinet body */}
      <rect x="80" y="75" width="280" height="300" rx="5" fill="url(#woodgrain)" stroke="#30363d" strokeWidth="2"/>

      {/* Cabinet door - left half open */}
      <rect x="80" y="75" width="135" height="300" rx="5" fill="#161b22" stroke="#3fb950" strokeWidth="1.5" opacity="0.5"/>
      <text x="147" y="230" fill="#3fb950" fontSize="8" textAnchor="middle" transform="rotate(-5 147 230)">OPEN</text>

      {/* Glass panel on right door */}
      <rect x="220" y="90" width="125" height="270" rx="3" fill="#1f6feb" fillOpacity="0.06" stroke="#30363d" strokeWidth="1"/>
      <text x="282" y="130" fill="#484f58" fontSize="8" textAnchor="middle">GLASS</text>
      <text x="282" y="142" fill="#484f58" fontSize="8" textAnchor="middle">PANEL</text>

      {/* Dish slots - visible through glass */}
      {[0,1,2,3,4,5,6,7].map(i => {
        const y = 155 + i*27;
        return (
          <g key={i}>
            <line x1="225" x2="340" y1={y} y2={y} stroke="#30363d" strokeWidth="1"/>
            {/* Plates */}
            <ellipse cx={245} cy={y-10} rx={14} ry={3} fill="none" stroke="#484f58" strokeWidth="1.2"/>
            <ellipse cx={264} cy={y-10} rx={14} ry={3} fill="none" stroke="#484f58" strokeWidth="1.2"/>
            <ellipse cx={283} cy={y-10} rx={14} ry={3} fill="none" stroke="#484f58" strokeWidth="1.2"/>
          </g>
        );
      })}

      {/* Vent slots on side */}
      <text x="370" y="90" fill="#3fb950" fontSize="8" letterSpacing="1">VENT SLOTS</text>
      {[0,1,2,3,4,5,6].map(i => (
        <rect key={i} x="356" y={110 + i*18} width="5" height="10" rx="2" fill="#3fb950" fillOpacity="0.5"/>
      ))}

      {/* Conveyor entry point at bottom */}
      <rect x="100" y="355" width="240" height="20" rx="3" fill="#21262d" stroke="#d29922" strokeWidth="1.5"/>
      <text x="220" y="369" fill="#d29922" fontSize="8" textAnchor="middle" letterSpacing="1">CONVEYOR ENTRY PORT</text>

      {/* Cabinet handle */}
      <rect x="353" y="200" width="6" height="50" rx="3" fill="#30363d" stroke="#484f58" strokeWidth="1"/>

      {/* ===== SIDE VIEW ===== */}
      <text x="580" y="68" fill="#484f58" fontSize="8" textAnchor="middle" letterSpacing="2">SIDE SECTION VIEW</text>

      {/* Cabinet side outline */}
      <rect x="460" y="75" width="240" height="300" rx="5" fill="url(#woodgrain)" stroke="#30363d" strokeWidth="2"/>

      {/* Conveyor belt end */}
      <rect x="460" y="340" width="240" height="18" rx="4" fill="#21262d" stroke="#d29922" strokeWidth="1.2"/>
      {[0,1,2,3,4,5,6,7].map(i => (
        <rect key={i} x={468 + i*28} y="343" width="16" height="9" rx="2" fill="#30363d"/>
      ))}

      {/* Air flow channels */}
      {/* Bottom vent in */}
      <rect x="460" y="348" width="60" height="12" rx="0" fill="#3fb950" fillOpacity="0.15" stroke="#3fb950" strokeWidth="1"/>
      <text x="490" y="357" fill="#3fb950" fontSize="6.5" textAnchor="middle">AIR IN</text>

      {/* Top vent out */}
      <rect x="460" y="75" width="60" height="12" rx="0" fill="#3fb950" fillOpacity="0.15" stroke="#3fb950" strokeWidth="1"/>
      <text x="490" y="84" fill="#3fb950" fontSize="6.5" textAnchor="middle">AIR OUT</text>

      {/* Airflow arrows */}
      {[490, 520, 560, 600, 640].map((x, i) => (
        <g key={i}>
          <line x1={x} y1="350" x2={x} y2="90" stroke="#3fb950" strokeWidth="0.7" strokeOpacity="0.3" strokeDasharray="4 3"/>
          <polygon points={`${x},90 ${x-4},100 ${x+4},100`} fill="#3fb950" fillOpacity="0.3"/>
        </g>
      ))}
      <text x="580" y="230" fill="#3fb950" fontSize="8" textAnchor="middle">PASSIVE</text>
      <text x="580" y="243" fill="#3fb950" fontSize="8" textAnchor="middle">AIRFLOW</text>

      {/* Shelf peg details */}
      {[130,160,190,220,250,280,310,340].map((y,i) => (
        <g key={i}>
          <circle cx="476" cy={y} r="3" fill="#3fb950" fillOpacity="0.6"/>
          <circle cx="686" cy={y} r="3" fill="#3fb950" fillOpacity="0.6"/>
          <line x1="479" x2="683" y1={y} y2={y} stroke="#30363d" strokeWidth="0.7"/>
        </g>
      ))}

      {/* Dish pegs on a shelf */}
      {[0,1,2,3,4,5].map(i => (
        <rect key={i} x={490 + i*25} y="200" width="3" height="18" rx="1" fill="#484f58"/>
      ))}

      {/* ANNOTATIONS */}
      <line x1="700" y1="130" x2="730" y2="110" stroke="#484f58" strokeWidth="0.8"/>
      <text x="732" y="108" fill="#484f58" fontSize="7.5">adjustable</text>
      <text x="732" y="119" fill="#484f58" fontSize="7.5">pegs</text>

      <line x1="700" y1="350" x2="730" y2="370" stroke="#484f58" strokeWidth="0.8"/>
      <text x="732" y="373" fill="#484f58" fontSize="7.5">belt entry</text>
    </svg>
  );
}

const DIAGRAMS = [
  {
    title: "Side Cross-Section",
    desc: "Shows the internal flow zones — input slot, three-stage wash tunnel, drying zone, and storage cabinet — as seen from the side.",
    component: <SideCrossSection/>,
    legend: [
      { color: "#d29922", label: "Input / Load Zone" },
      { color: "#1f6feb", label: "Wash Stages" },
      { color: "#3fb950", label: "Storage Cabinet" },
      { color: "#484f58", label: "Conveyor Belt" },
    ]
  },
  {
    title: "Top-Down Layout",
    desc: "Overhead view showing the counter footprint, zone widths, spray nozzle positions, and overall dimensions (~180 × 60 cm).",
    component: <TopDownLayout/>,
    legend: [
      { color: "#d29922", label: "Input Zone" },
      { color: "#58a6ff", label: "Wash Zones (3 stages)" },
      { color: "#3fb950", label: "Storage Cabinet" },
    ]
  },
  {
    title: "Water Flow System",
    desc: "Schematic of the cascading grey-water reuse loop — rinse water feeds the next cycle's pre-rinse, minimising fresh water consumption.",
    component: <WaterFlowSystem/>,
    legend: [
      { color: "#3fb950", label: "Fresh / Mains Water" },
      { color: "#58a6ff", label: "Reused Rinse → Pre-rinse" },
      { color: "#f85149", label: "Waste to Drain" },
      { color: "#a371f7", label: "Detergent Dosing" },
      { color: "#d29922", label: "Heated Water" },
    ]
  },
  {
    title: "Cabinet Detail",
    desc: "Front and side section views of the storage cabinet — showing adjustable peg slots, passive airflow channels, glass viewing panel, and conveyor entry port.",
    component: <CabinetDetail/>,
    legend: [
      { color: "#3fb950", label: "Ventilation / Airflow" },
      { color: "#d29922", label: "Conveyor Entry Port" },
      { color: "#484f58", label: "Adjustable Dish Pegs" },
    ]
  },
];

export default function App() {
  const [active, setActive] = useState(0);
  const diagram = DIAGRAMS[active];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <h1>Design Concept</h1>
          <h2>Continuous-Flow Conveyor Dishwasher</h2>
        </div>

        <div className="tabs">
          {DIAGRAMS.map((d, i) => (
            <button
              key={i}
              className={`tab ${active === i ? "active" : ""}`}
              onClick={() => setActive(i)}
            >
              {d.title}
            </button>
          ))}
        </div>

        <div className="diagram-card" key={active}>
          <div className="diagram-title">{`0${active+1} — ${diagram.title}`}</div>
          <div className="diagram-desc">{diagram.desc}</div>
          {diagram.component}
          <div className="legend">
            {diagram.legend.map((l, i) => (
              <div className="legend-item" key={i}>
                <div className="legend-dot" style={{ background: l.color }}/>
                {l.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
