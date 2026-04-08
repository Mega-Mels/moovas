"use client";

import { useEffect, useState } from "react";

export default function BullPopup() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000); // disappear after exactly 8 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 pointer-events-none">
      <div className="relative flex flex-col items-center">
        {/* Bull SVG – stylized with horns */}
        <svg 
          className="bull-pop w-96 h-96 md:w-[420px] md:h-[420px] drop-shadow-2xl" 
          viewBox="0 0 400 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Body */}
          <ellipse cx="200" cy="260" rx="110" ry="90" fill="#3f2a1e" />
          {/* Head */}
          <ellipse cx="200" cy="170" rx="75" ry="85" fill="#3f2a1e" />
          {/* Left Horn */}
          <path d="M135 110 Q95 45 125 68" stroke="#e5d8c0" strokeWidth="38" strokeLinecap="round" fill="none" />
          {/* Right Horn */}
          <path d="M265 110 Q305 45 275 68" stroke="#e5d8c0" strokeWidth="38" strokeLinecap="round" fill="none" />
          {/* Ears */}
          <ellipse cx="135" cy="155" rx="28" ry="35" fill="#3f2a1e" transform="rotate(-35 135 155)" />
          <ellipse cx="265" cy="155" rx="28" ry="35" fill="#3f2a1e" transform="rotate(35 265 155)" />
          {/* Eyes */}
          <circle cx="158" cy="158" r="14" fill="#fff" />
          <circle cx="242" cy="158" r="14" fill="#fff" />
          <circle cx="158" cy="158" r="7" fill="#111" />
          <circle cx="242" cy="158" r="7" fill="#111" />
          {/* Nose */}
          <ellipse cx="200" cy="192" rx="26" ry="16" fill="#2a1f17" />
          {/* Mouth line */}
          <path d="M175 205 Q200 212 225 205" stroke="#111" strokeWidth="6" strokeLinecap="round" />
        </svg>

        <div className="mt-6 text-center">
          <p className="text-amber-400 font-black text-4xl tracking-[0.1em] drop-shadow-md">MOOVA BULL</p>
          <p className="text-slate-400 text-sm font-mono">POWERING ESWATINI FORWARD</p>
        </div>
      </div>
    </div>
  );
}