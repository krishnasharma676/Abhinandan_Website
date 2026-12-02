import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

/**
 * Interactive Full-Width Horizontal Satin Ribbon ("Rassi") + Tied Couture Bow.
 * Spans edge-to-edge horizontally across the hero stage at rest, then zooms,
 * visibly unties/opens its bow wings & tails, rotates 90deg vertical, and splits cleanly.
 */
const InteractiveRibbon = forwardRef(function InteractiveRibbon(
  { className = '' },
  ref
) {
  const rootRef = useRef(null);
  const strapRef = useRef(null);
  const leftLoopRef = useRef(null);
  const rightLoopRef = useRef(null);
  const leftTailRef = useRef(null);
  const rightTailRef = useRef(null);
  const knotRef = useRef(null);
  const [untiedPulse, setUntiedPulse] = useState(0);

  useImperativeHandle(ref, () => ({
    root: rootRef.current,
    strap: strapRef.current,
    leftLoop: leftLoopRef.current,
    rightLoop: rightLoopRef.current,
    leftTail: leftTailRef.current,
    rightTail: rightTailRef.current,
    knot: knotRef.current,
  }));

  const handleTap = (e) => {
    setUntiedPulse((k) => k + 1);
    try {
      const x = e?.clientX ? e.clientX / window.innerWidth : 0.5;
      const y = e?.clientY ? e.clientY / window.innerHeight : 0.65;
      confetti({
        particleCount: 28,
        spread: 60,
        startVelocity: 26,
        scalar: 0.72,
        origin: { x, y },
        colors: ['#FB1443', '#FFE885', '#FFA6B6', '#FFFFFF', '#D4AF37'],
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore confetti errors in restricted environments
    }
  };

  return (
    <div
      ref={rootRef}
      onClick={handleTap}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTap(e);
        }
      }}
      data-cursor="SCROLL"
      aria-label="Interactive luxury crimson satin ribbon — tap to flutter or scroll to unwrap"
      className={`relative w-full h-full flex items-center justify-center cursor-pointer select-none group ${className}`}
    >
      {/* Full-Width Horizontal Crimson Satin Rassi spanning completely edge-to-edge across site */}
      <div
        ref={strapRef}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180vmax] h-5 sm:h-6 lg:h-7 origin-center will-change-transform flex flex-col justify-between py-[2px]"
        style={{
          background:
            'linear-gradient(180deg, #8F0422 0%, #DF0E3A 22%, #FB1443 44%, #FF7C9A 52%, #FB1443 66%, #B0072B 100%)',
          boxShadow: '0 8px 24px rgba(53, 28, 78, 0.2), 0 2px 10px rgba(251, 20, 67, 0.25)',
        }}
        aria-hidden="true"
      >
        <span className="block w-full h-[1px] bg-[#FFE885]/75" />
        <span className="block w-full h-[1px] bg-[#FFE885]/75" />
      </div>

      {/* Center Volumetric Satin Gift Bow tied right onto the horizontal rassi */}
      <motion.div
        key={untiedPulse}
        animate={{
          y: [0, -4, 0],
          scale: untiedPulse > 0 ? [1, 1.09, 0.96, 1] : 1,
        }}
        transition={
          untiedPulse > 0
            ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
            : { y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' } }
        }
        className="relative z-10 w-[210px] sm:w-[245px] lg:w-[275px] h-auto transition-transform duration-300 group-hover:scale-105 will-change-transform"
      >
        <svg
          viewBox="0 0 320 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto overflow-visible drop-shadow-[0_12px_22px_rgba(53,28,78,0.22)]"
        >
          <defs>
            <linearGradient id="ribbonInnerLeft" x1="25" y1="55" x2="150" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D0219" />
              <stop offset="55%" stopColor="#A9092C" />
              <stop offset="100%" stopColor="#D60E39" />
            </linearGradient>
            <linearGradient id="ribbonInnerRight" x1="295" y1="55" x2="170" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6D0219" />
              <stop offset="55%" stopColor="#A9092C" />
              <stop offset="100%" stopColor="#D60E39" />
            </linearGradient>

            <linearGradient id="ribbonLoopLeft" x1="20" y1="40" x2="155" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D80D38" />
              <stop offset="35%" stopColor="#FB1443" />
              <stop offset="58%" stopColor="#FF7594" />
              <stop offset="82%" stopColor="#FB1443" />
              <stop offset="100%" stopColor="#A60829" />
            </linearGradient>
            <linearGradient id="ribbonLoopRight" x1="300" y1="40" x2="165" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D80D38" />
              <stop offset="35%" stopColor="#FB1443" />
              <stop offset="58%" stopColor="#FF7594" />
              <stop offset="82%" stopColor="#FB1443" />
              <stop offset="100%" stopColor="#A60829" />
            </linearGradient>

            <linearGradient id="ribbonTailLeft" x1="150" y1="108" x2="65" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9E0627" />
              <stop offset="35%" stopColor="#FB1443" />
              <stop offset="68%" stopColor="#FF5F82" />
              <stop offset="100%" stopColor="#CC0A33" />
            </linearGradient>
            <linearGradient id="ribbonTailRight" x1="170" y1="108" x2="255" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9E0627" />
              <stop offset="35%" stopColor="#FB1443" />
              <stop offset="68%" stopColor="#FF5F82" />
              <stop offset="100%" stopColor="#CC0A33" />
            </linearGradient>

            <radialGradient id="ribbonKnotGrad" cx="42%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#FF7E9B" />
              <stop offset="45%" stopColor="#FB1443" />
              <stop offset="88%" stopColor="#B4082D" />
              <stop offset="100%" stopColor="#7C021B" />
            </radialGradient>

            <linearGradient id="goldEdge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Flowing Forked Tails */}
          <g ref={leftTailRef} style={{ transformOrigin: '148px 110px' }}>
            <path
              d="M150 108 C132 142, 102 178, 72 204 L96 196 L112 214 C132 182, 148 148, 156 116 Z"
              fill="url(#ribbonTailLeft)"
            />
            <path
              d="M148 112 C131 144, 104 176, 78 198"
              stroke="url(#goldEdge)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>

          <g ref={rightTailRef} style={{ transformOrigin: '172px 110px' }}>
            <path
              d="M170 108 C188 142, 218 178, 248 204 L224 196 L208 214 C188 182, 172 148, 164 116 Z"
              fill="url(#ribbonTailRight)"
            />
            <path
              d="M172 112 C189 144, 216 176, 242 198"
              stroke="url(#goldEdge)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>

          {/* Left Bow Wing */}
          <g ref={leftLoopRef} style={{ transformOrigin: '146px 96px' }}>
            <path
              d="M146 92 C110 42, 34 38, 26 84 C20 120, 74 134, 142 104 Z"
              fill="url(#ribbonInnerLeft)"
            />
            <path
              d="M148 96 C118 52, 42 52, 28 84 C18 106, 44 132, 92 124 C118 120, 136 108, 148 102 Z"
              fill="url(#ribbonLoopLeft)"
            />
            <path
              d="M142 96 C112 68, 60 68, 38 86"
              stroke="#FFE3EA"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M146 94 C116 54, 46 54, 30 82"
              stroke="url(#goldEdge)"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M140 100 C110 92, 68 96, 42 106"
              stroke="#7A031C"
              strokeOpacity="0.55"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>

          {/* Right Bow Wing */}
          <g ref={rightLoopRef} style={{ transformOrigin: '174px 96px' }}>
            <path
              d="M174 92 C210 42, 286 38, 294 84 C300 120, 246 134, 178 104 Z"
              fill="url(#ribbonInnerRight)"
            />
            <path
              d="M172 96 C202 52, 278 52, 292 84 C302 106, 276 132, 228 124 C202 120, 184 108, 172 102 Z"
              fill="url(#ribbonLoopRight)"
            />
            <path
              d="M178 96 C208 68, 260 68, 282 86"
              stroke="#FFE3EA"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M174 94 C204 54, 274 54, 290 82"
              stroke="url(#goldEdge)"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M180 100 C210 92, 252 96, 278 106"
              stroke="#7A031C"
              strokeOpacity="0.55"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>

          {/* Center Sculpted Silk Knot Pillow */}
          <g ref={knotRef} style={{ transformOrigin: '160px 98px' }}>
            <rect
              x="140"
              y="76"
              width="40"
              height="44"
              rx="15"
              fill="url(#ribbonKnotGrad)"
              stroke="#FFE885"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            <path
              d="M150 84 C156 80, 165 80, 171 85"
              stroke="#FFFFFF"
              strokeOpacity="0.48"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="160" cy="98" r="3" fill="#FFF4C8" fillOpacity="0.85" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
});

export default InteractiveRibbon;
