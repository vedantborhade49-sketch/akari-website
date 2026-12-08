import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Crosshairs } from './BrutalistGraphics';
import MagneticButton from './MagneticButton';
import { sound } from '../utils/audio';

const CINEMATIC_EASE = [0.22, 1, 0.36, 1];

const INDUSTRY_ASSETS = {
  hospitality: {
    primaryImage:
      'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=1400&auto=format&fit=crop',
    detailImage:
      'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop',
  },
  realestate: {
    primaryImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop',
    detailImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
  },
};

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mql = window.matchMedia(query);
    const onChange = (event) => setMatches(event.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/**
 * Hand-drawn editorial menu crest & botanical olive mark for Restaurants & Hospitality
 */
function CulinaryMenuMarks({ isActive, shouldReduceMotion }) {
  const drawTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.75, ease: CINEMATIC_EASE };

  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-full pointer-events-none select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle hand-drawn tasting plate circle */}
      <motion.path
        d="M180 42C258 40 318 102 316 180C314 256 254 318 178 316C104 314 44 252 46 178C48 106 106 44 180 42Z"
        stroke={isActive ? 'rgba(244, 235, 221, 0.32)' : 'rgba(33, 27, 24, 0.14)'}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="6 6"
        initial={false}
        animate={{
          pathLength: isActive ? 1 : 0.45,
          opacity: isActive ? 1 : 0.55,
        }}
        transition={drawTransition}
      />

      {/* Organic menu underline brush arc */}
      <motion.path
        d="M52 276C115 262 195 264 292 278"
        stroke={isActive ? '#F4EBDD' : '#C83E17'}
        strokeOpacity={isActive ? 0.55 : 0.28}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={false}
        animate={{
          pathLength: isActive ? 1 : 0.35,
        }}
        transition={drawTransition}
      />

      {/* Restrained muted olive botanical sprig mark */}
      <motion.g
        initial={false}
        animate={{
          opacity: isActive ? 0.9 : 0.35,
          y: isActive && !shouldReduceMotion ? 0 : 4,
        }}
        transition={drawTransition}
      >
        <path
          d="M274 74C284 86 292 102 296 118"
          stroke={isActive ? '#A8B88C' : '#556041'}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M283 84C293 78 302 80 304 86C296 90 288 89 283 84Z"
          fill={isActive ? 'rgba(168, 184, 140, 0.38)' : 'rgba(85, 96, 65, 0.2)'}
          stroke={isActive ? '#A8B88C' : '#556041'}
          strokeWidth="1"
        />
        <path
          d="M289 98C278 96 270 101 271 107C279 109 286 105 289 98Z"
          fill={isActive ? 'rgba(168, 184, 140, 0.38)' : 'rgba(85, 96, 65, 0.2)'}
          stroke={isActive ? '#A8B88C' : '#556041'}
          strokeWidth="1"
        />
      </motion.g>
    </svg>
  );
}

/**
 * Architectural blueprint & floor-plan grid overlay for Real Estate & Property
 */
function ArchitecturalFloorplanOverlay({ isActive, shouldReduceMotion }) {
  const drawTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.72, ease: CINEMATIC_EASE };

  return (
    <svg
      viewBox="0 0 480 560"
      className="w-full h-full pointer-events-none select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Fine architectural grid */}
      <g
        stroke={isActive ? 'rgba(181, 154, 105, 0.24)' : 'rgba(33, 27, 24, 0.1)'}
        strokeWidth="0.75"
      >
        <line x1="60" y1="0" x2="60" y2="560" />
        <line x1="180" y1="0" x2="180" y2="560" />
        <line x1="300" y1="0" x2="300" y2="560" />
        <line x1="420" y1="0" x2="420" y2="560" />
        <line x1="0" y1="90" x2="480" y2="90" />
        <line x1="0" y1="230" x2="480" y2="230" />
        <line x1="0" y1="370" x2="480" y2="370" />
        <line x1="0" y1="470" x2="480" y2="470" />
      </g>

      {/* Floor-plan structural walls & terrace datum */}
      <motion.path
        d="M60 120 H420 V370 H250 M60 120 V370 H165"
        stroke={isActive ? '#B59A69' : 'rgba(33, 27, 24, 0.28)'}
        strokeWidth="1.35"
        initial={false}
        animate={{
          pathLength: isActive ? 1 : 0.45,
          opacity: isActive ? 0.85 : 0.45,
        }}
        transition={drawTransition}
      />

      {/* Architectural door swing quarter-circle arc */}
      <motion.path
        d="M165 370 A85 85 0 0 1 250 285 V370"
        stroke={isActive ? 'rgba(223, 208, 184, 0.55)' : 'rgba(33, 27, 24, 0.2)'}
        strokeWidth="1"
        strokeDasharray="4 4"
        initial={false}
        animate={{
          pathLength: isActive ? 1 : 0.3,
          opacity: isActive ? 0.9 : 0.35,
        }}
        transition={drawTransition}
      />

      {/* Elevation measurement tick marks */}
      <motion.g
        initial={false}
        animate={{ opacity: isActive ? 0.95 : 0.3 }}
        transition={drawTransition}
      >
        <line x1="48" y1="120" x2="72" y2="120" stroke="#C83E17" strokeWidth="1.5" />
        <line x1="48" y1="370" x2="72" y2="370" stroke="#C83E17" strokeWidth="1.5" />
        <circle cx="420" cy="120" r="4" fill="#C83E17" />
        <circle cx="420" cy="120" r="10" stroke="#B59A69" strokeWidth="0.9" />
      </motion.g>
    </svg>
  );
}

/**
 * Industry 01: Restaurants & Hospitality Card
 */
function RestaurantIndustryCard({
  isActive,
  isDimmed,
  isCompactViewport,
  shouldReduceMotion,
  onActivate,
  onToggleMobile,
  onOpenInquiry,
}) {
  const showRich = isCompactViewport || isActive;
  const dur = shouldReduceMotion ? 0.01 : 0.68;

  const clipClosed = shouldReduceMotion
    ? 'inset(0% 0% 0% 0% round 0px)'
    : 'inset(14% 12% 22% 12% round 160px 160px 6px 6px)';
  const clipOpen = 'inset(0% 0% 0% 0% round 0px)';

  return (
    <motion.article
      tabIndex={0}
      onMouseEnter={() => {
        if (!isCompactViewport) onActivate('hospitality');
      }}
      onFocus={() => {
        if (!isCompactViewport) onActivate('hospitality');
      }}
      onClick={() => {
        if (isCompactViewport) onToggleMobile('hospitality');
      }}
      data-cursor="view"
      data-cursor-text="DINING"
      initial={false}
      animate={{
        opacity: isDimmed ? 0.52 : 1,
      }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: CINEMATIC_EASE }}
      className={`relative min-h-[540px] lg:min-h-[620px] border-2 border-ink overflow-hidden flex flex-col justify-between p-6 sm:p-8 lg:p-10 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion ${
        isCompactViewport && isActive ? 'ring-2 ring-vermilion ring-offset-2 ring-offset-cream' : ''
      }`}
      style={{
        backgroundColor: showRich ? '#A83212' : '#FAF5ED',
        transition: shouldReduceMotion
          ? 'none'
          : 'background-color 680ms cubic-bezier(0.22, 1, 0.36, 1), border-color 680ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Smooth terracotta / espresso gradient backdrop */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showRich ? 1 : 0 }}
        transition={{ duration: dur, ease: CINEMATIC_EASE }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(155deg, #C83E17 0%, #9E2D0E 55%, #34160E 100%)',
        }}
      />

      {/* Clipped food & restaurant photograph with zoom 1.06 -> 1.0 */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: showRich ? clipOpen : clipClosed,
          opacity: showRich ? 0.88 : isDimmed ? 0.08 : 0.16,
        }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.72, ease: CINEMATIC_EASE }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <motion.img
          src={INDUSTRY_ASSETS.hospitality.primaryImage}
          alt="Warm culinary dining room and plated gastronomy"
          initial={false}
          animate={{
            scale: shouldReduceMotion ? 1 : showRich ? 1 : 1.06,
          }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.78, ease: CINEMATIC_EASE }}
          className="w-full h-full object-cover will-change-transform"
          style={{
            filter: showRich
              ? 'contrast(1.06) saturate(1.08) brightness(0.88)'
              : 'grayscale(55%) sepia(20%) contrast(0.95)',
            transition: shouldReduceMotion ? 'none' : 'filter 680ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        {/* Integrated editorial espresso & terracotta scrim so photo melts into layout */}
        <div
          className="absolute inset-0"
          style={{
            background: showRich
              ? 'linear-gradient(180deg, rgba(52, 22, 14, 0.45) 0%, rgba(168, 50, 18, 0.35) 40%, rgba(33, 27, 24, 0.92) 100%)'
              : 'linear-gradient(180deg, rgba(250, 245, 237, 0.72) 0%, rgba(250, 245, 237, 0.85) 100%)',
          }}
        />
      </motion.div>

      {/* Hand-drawn menu crest & muted olive decorative marks */}
      <div className="absolute right-0 top-6 w-72 h-72 sm:w-80 sm:h-80 pointer-events-none z-10">
        <CulinaryMenuMarks isActive={showRich} shouldReduceMotion={shouldReduceMotion} />
      </div>

      {/* Inner editorial menu double-hairline frame */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: showRich ? 0.45 : 0.14,
          scale: shouldReduceMotion ? 1 : showRich ? 1 : 0.985,
        }}
        transition={{ duration: dur, ease: CINEMATIC_EASE }}
        className="absolute inset-3.5 border pointer-events-none z-10"
        style={{
          borderColor: showRich ? '#F4EBDD' : '#211B18',
        }}
      />

      {/* Inactive darkening scrim when sibling Real Estate card is hovered */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isDimmed ? 0.38 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.5, ease: CINEMATIC_EASE }}
        className="absolute inset-0 bg-ink pointer-events-none z-20"
      />

      {/* Top Editorial Menu Bar + Secondary Close-up Food Texture */}
      <div className="relative z-20 flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div
            className="flex items-center gap-2.5 font-space text-[11px] font-bold tracking-widest uppercase transition-colors duration-500"
            style={{ color: showRich ? '#F4EBDD' : '#211B18' }}
          >
            <span
              className="px-2 py-0.5 border text-[10px] transition-colors duration-500"
              style={{
                borderColor: showRich ? 'rgba(244,235,221,0.45)' : 'rgba(33,27,24,0.35)',
                backgroundColor: showRich ? 'rgba(33,27,24,0.45)' : 'transparent',
              }}
            >
              01 // 飲食
            </span>
            <span className="opacity-75">COURSE 01 · HOSPITALITY</span>
          </div>

          {/* Restrained Muted Olive Editorial Menu Stamp */}
          <motion.div
            initial={false}
            animate={{
              opacity: showRich ? 1 : 0.72,
              y: shouldReduceMotion ? 0 : showRich ? 0 : 2,
            }}
            transition={{ duration: dur, ease: CINEMATIC_EASE }}
            className="inline-flex items-center gap-2 px-2.5 py-1 font-space text-[10px] font-semibold tracking-widest uppercase border"
            style={{
              backgroundColor: showRich ? 'rgba(85, 96, 65, 0.88)' : 'rgba(85, 96, 65, 0.12)',
              borderColor: showRich ? 'rgba(244, 235, 221, 0.35)' : 'rgba(85, 96, 65, 0.35)',
              color: showRich ? '#F4EBDD' : '#414A32',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ backgroundColor: showRich ? '#F4EBDD' : '#556041' }}
            />
            <span>TASTING &amp; DINING ROOMS</span>
          </motion.div>
        </div>

        {/* Close-up Food Texture Menu Vignette (Packaging-inspired inset) */}
        <motion.div
          initial={false}
          animate={{
            opacity: showRich ? 1 : 0,
            y: shouldReduceMotion ? 0 : showRich ? 0 : 12,
            scale: shouldReduceMotion ? 1 : showRich ? 1 : 0.94,
          }}
          transition={{ duration: dur, ease: CINEMATIC_EASE }}
          className="hidden sm:block w-28 h-28 md:w-32 md:h-32 shrink-0 p-1 bg-cream/95 border border-ink shadow-xl relative"
        >
          <img
            src={INDUSTRY_ASSETS.hospitality.detailImage}
            alt="Close-up culinary craft texture"
            className="w-full h-full object-cover"
          />
          <span className="absolute -bottom-2.5 left-2 bg-ink text-cream font-space text-[9px] font-bold tracking-widest px-1.5 py-0.5 uppercase">
            CRAFT
          </span>
        </motion.div>
      </div>

      {/* Bottom Editorial Title, Supporting Copy & Action */}
      <div className="relative z-20 pt-12 space-y-5">
        <motion.div
          initial={false}
          animate={{
            y: shouldReduceMotion || isCompactViewport ? 0 : showRich ? 0 : 96,
          }}
          transition={{ duration: dur, ease: CINEMATIC_EASE }}
          className="space-y-5 will-change-transform"
        >
          {/* Thin animated menu divider rule */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              scaleX: showRich ? 1 : 0.32,
              opacity: showRich ? 0.75 : 0.35,
            }}
            transition={{ duration: dur, ease: CINEMATIC_EASE }}
            className="h-[1px] w-full origin-left"
            style={{ backgroundColor: showRich ? '#F4EBDD' : '#211B18' }}
          />

          <h3
            className="font-anton uppercase leading-[0.9] tracking-tight text-4xl sm:text-5xl xl:text-[3.4rem] transition-colors duration-500"
            style={{ color: showRich ? '#F4EBDD' : '#211B18' }}
          >
            RESTAURANTS &amp; <br />
            HOSPITALITY
          </h3>
        </motion.div>

        {/* Supporting Text & Editorial Tags */}
        <motion.div
          initial={false}
          animate={{
            opacity: showRich ? 1 : 0,
            y: shouldReduceMotion ? 0 : showRich ? 0 : 18,
          }}
          transition={{ duration: dur, ease: CINEMATIC_EASE }}
          className={`space-y-4 ${showRich ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <p className="font-sans text-lg sm:text-xl text-cream/95 font-medium leading-snug max-w-md">
            Make every visit worth remembering.
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-space text-[11px] tracking-wider uppercase text-cream/80">
            <span>Culinary Storytelling</span>
            <span className="text-cream/40">/</span>
            <span>Menu &amp; Packaging Direction</span>
            <span className="text-cream/40">/</span>
            <span>Direct Reservations</span>
          </div>

          <div className="pt-2">
            <MagneticButton
              onClick={(e) => {
                e.stopPropagation();
                onOpenInquiry('Hospitality & Dining');
              }}
              variant="dark"
              size="md"
              className="border-cream/40"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              DISCUSS HOSPITALITY
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Quiet resting footer indicator on desktop default state */}
      {!isCompactViewport && (
        <motion.div
          initial={false}
          animate={{ opacity: showRich ? 0 : 0.65 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.35 }}
          className="absolute bottom-6 inset-x-6 sm:inset-x-8 lg:inset-x-10 lg:bottom-8 z-20 flex items-center justify-between font-space text-[11px] font-bold tracking-widest uppercase text-ink pointer-events-none"
          aria-hidden="true"
        >
          <span>EXPLORE CULINARY DIRECTION</span>
          <span>[ HOVER ]</span>
        </motion.div>
      )}

      <Crosshairs
        className="absolute inset-0 z-20"
        color={showRich ? 'border-cream/40' : 'border-ink/40'}
      />
    </motion.article>
  );
}

/**
 * Industry 02: Real Estate & Property Card (with pointer-driven parallax)
 */
function RealEstateIndustryCard({
  isActive,
  isDimmed,
  isCompactViewport,
  shouldReduceMotion,
  onActivate,
  onToggleMobile,
  onOpenInquiry,
}) {
  const cardRef = useRef(null);
  const showRich = isCompactViewport || isActive;
  const dur = shouldReduceMotion ? 0.01 : 0.68;

  // GPU-friendly spring parallax driven by pointer coordinates
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const photoX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const photoY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const gridX = useTransform(smoothX, [-1, 1], [6, -6]);
  const gridY = useTransform(smoothY, [-1, 1], [4, -4]);

  const handlePointerMove = (e) => {
    if (isCompactViewport || shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const clipClosed = shouldReduceMotion
    ? 'inset(0% 0% 0% 0%)'
    : 'inset(12% 20% 18% 20%)';
  const clipOpen = 'inset(0% 0% 0% 0%)';

  return (
    <motion.article
      ref={cardRef}
      tabIndex={0}
      onMouseEnter={() => {
        if (!isCompactViewport) onActivate('realestate');
      }}
      onMouseMove={handlePointerMove}
      onMouseLeave={resetPointer}
      onFocus={() => {
        if (!isCompactViewport) onActivate('realestate');
      }}
      onClick={() => {
        if (isCompactViewport) onToggleMobile('realestate');
      }}
      data-cursor="view"
      data-cursor-text="PROPERTY"
      initial={false}
      animate={{
        opacity: isDimmed ? 0.52 : 1,
      }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: CINEMATIC_EASE }}
      className={`relative min-h-[540px] lg:min-h-[620px] border-2 border-ink overflow-hidden flex flex-col justify-between p-6 sm:p-8 lg:p-10 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
        isCompactViewport && isActive ? 'ring-2 ring-gold ring-offset-2 ring-offset-cream' : ''
      }`}
      style={{
        backgroundColor: showRich ? '#171311' : '#EDE4D5',
        transition: shouldReduceMotion
          ? 'none'
          : 'background-color 680ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Deep Charcoal & Warm Architectural Stone Gradient */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showRich ? 1 : 0 }}
        transition={{ duration: dur, ease: CINEMATIC_EASE }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(160deg, #241F1B 0%, #15110F 60%, #1C1714 100%)',
        }}
      />

      {/* Masked Architectural Photograph with Pointer Parallax */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: showRich ? clipOpen : clipClosed,
          opacity: showRich ? 0.86 : isDimmed ? 0.08 : 0.15,
        }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.72, ease: CINEMATIC_EASE }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <motion.div
          className="w-full h-full will-change-transform"
          style={
            shouldReduceMotion || isCompactViewport
              ? undefined
              : { x: photoX, y: photoY }
          }
        >
          <motion.img
            src={INDUSTRY_ASSETS.realestate.primaryImage}
            alt="Contemporary residential architectural facade and glass volume"
            initial={false}
            animate={{
              scale: shouldReduceMotion ? 1 : showRich ? 1.07 : 1.12,
            }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.78, ease: CINEMATIC_EASE }}
            className="w-full h-full object-cover will-change-transform"
            style={{
              filter: showRich
                ? 'contrast(1.08) brightness(0.84) saturate(0.85)'
                : 'grayscale(85%) contrast(0.92)',
              transition: shouldReduceMotion ? 'none' : 'filter 680ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
        </motion.div>

        {/* Charcoal / Warm Stone Gradient Integration Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background: showRich
              ? 'linear-gradient(180deg, rgba(21, 17, 15, 0.48) 0%, rgba(21, 17, 15, 0.36) 44%, rgba(19, 15, 13, 0.94) 100%)'
              : 'linear-gradient(180deg, rgba(237, 228, 213, 0.76) 0%, rgba(237, 228, 213, 0.88) 100%)',
          }}
        />
      </motion.div>

      {/* Animated Floor-Plan & Architectural Grid Overlay (Counter-Parallax) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-10 will-change-transform"
        style={
          shouldReduceMotion || isCompactViewport
            ? undefined
            : { x: gridX, y: gridY }
        }
      >
        <ArchitecturalFloorplanOverlay
          isActive={showRich}
          shouldReduceMotion={shouldReduceMotion}
        />
      </motion.div>

      {/* Inactive darkening scrim when sibling Restaurant card is hovered */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isDimmed ? 0.38 : 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.5, ease: CINEMATIC_EASE }}
        className="absolute inset-0 bg-ink pointer-events-none z-20"
      />

      {/* Top Architectural Datum Bar + Secondary Interior Elevation Plate */}
      <div className="relative z-20 flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div
            className="flex items-center gap-2.5 font-space text-[11px] font-bold tracking-widest uppercase transition-colors duration-500"
            style={{ color: showRich ? '#DFD0B8' : '#211B18' }}
          >
            <span
              className="px-2 py-0.5 border text-[10px] transition-colors duration-500"
              style={{
                borderColor: showRich ? 'rgba(181, 154, 105, 0.55)' : 'rgba(33, 27, 24, 0.35)',
                color: showRich ? '#B59A69' : '#211B18',
              }}
            >
              02 // 不動産
            </span>
            <span className="opacity-75">PLAN 02 · ARCHITECTURE</span>
          </div>

          {/* Muted Gold & Vermilion Architectural Elevation Coordinate Tag */}
          <motion.div
            initial={false}
            animate={{
              opacity: showRich ? 1 : 0.72,
              y: shouldReduceMotion ? 0 : showRich ? 0 : 2,
            }}
            transition={{ duration: dur, ease: CINEMATIC_EASE }}
            className="inline-flex items-center gap-2 px-2.5 py-1 font-space text-[10px] font-semibold tracking-widest uppercase border"
            style={{
              backgroundColor: showRich ? 'rgba(33, 27, 24, 0.85)' : 'rgba(181, 154, 105, 0.14)',
              borderColor: showRich ? 'rgba(181, 154, 105, 0.48)' : 'rgba(33, 27, 24, 0.25)',
              color: showRich ? '#B59A69' : '#574A38',
            }}
          >
            <span
              className="w-1.5 h-1.5 inline-block"
              style={{ backgroundColor: '#C83E17' }}
            />
            <span>ELEVATION // SCALE 1:100</span>
          </motion.div>
        </div>

        {/* Architectural Interior Plate Inset */}
        <motion.div
          initial={false}
          animate={{
            opacity: showRich ? 1 : 0,
            y: shouldReduceMotion ? 0 : showRich ? 0 : 12,
            scale: shouldReduceMotion ? 1 : showRich ? 1 : 0.94,
          }}
          transition={{ duration: dur, ease: CINEMATIC_EASE }}
          className="hidden sm:block w-28 h-28 md:w-32 md:h-32 shrink-0 p-1 bg-ink-deep border border-gold/60 shadow-2xl relative"
        >
          <img
            src={INDUSTRY_ASSETS.realestate.detailImage}
            alt="Minimalist luxury property interior architecture"
            className="w-full h-full object-cover"
          />
          <span className="absolute -bottom-2.5 right-2 bg-gold text-ink font-space text-[9px] font-bold tracking-widest px-1.5 py-0.5 uppercase">
            INTERIOR
          </span>
        </motion.div>
      </div>

      {/* Bottom Architectural Title, Supporting Copy & Action */}
      <div className="relative z-20 pt-12 space-y-5">
        <motion.div
          initial={false}
          animate={{
            y: shouldReduceMotion || isCompactViewport ? 0 : showRich ? 0 : 96,
          }}
          transition={{ duration: dur, ease: CINEMATIC_EASE }}
          className="space-y-5 will-change-transform"
        >
          {/* Fine architectural datum rule with gold marker */}
          <div className="relative flex items-center">
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{
                scaleX: showRich ? 1 : 0.32,
                opacity: showRich ? 0.8 : 0.35,
              }}
              transition={{ duration: dur, ease: CINEMATIC_EASE }}
              className="h-[1px] w-full origin-left"
              style={{ backgroundColor: showRich ? '#B59A69' : '#211B18' }}
            />
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ opacity: showRich ? 1 : 0 }}
              transition={{ duration: dur, ease: CINEMATIC_EASE }}
              className="w-1.5 h-1.5 bg-vermilion shrink-0 ml-2"
            />
          </div>

          <h3
            className="font-anton uppercase leading-[0.9] tracking-tight text-4xl sm:text-5xl xl:text-[3.4rem] transition-colors duration-500"
            style={{ color: showRich ? '#F4EBDD' : '#211B18' }}
          >
            REAL ESTATE &amp; <br />
            PROPERTY
          </h3>
        </motion.div>

        {/* Supporting Text & Architectural Scope */}
        <motion.div
          initial={false}
          animate={{
            opacity: showRich ? 1 : 0,
            y: shouldReduceMotion ? 0 : showRich ? 0 : 18,
          }}
          transition={{ duration: dur, ease: CINEMATIC_EASE }}
          className={`space-y-4 ${showRich ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          <p className="font-sans text-lg sm:text-xl text-cream-dark font-medium leading-snug max-w-md">
            Turn properties into opportunities.
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-space text-[11px] tracking-wider uppercase text-gold-light">
            <span>Architectural Portals</span>
            <span className="text-cream/30">/</span>
            <span>Development Positioning</span>
            <span className="text-cream/30">/</span>
            <span>Buyer Acquisition</span>
          </div>

          <div className="pt-2">
            <MagneticButton
              onClick={(e) => {
                e.stopPropagation();
                onOpenInquiry('Real Estate & Property');
              }}
              variant="gold"
              size="md"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              DISCUSS REAL ESTATE
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Quiet resting footer indicator on desktop default state */}
      {!isCompactViewport && (
        <motion.div
          initial={false}
          animate={{ opacity: showRich ? 0 : 0.65 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.35 }}
          className="absolute bottom-6 inset-x-6 sm:inset-x-8 lg:inset-x-10 lg:bottom-8 z-20 flex items-center justify-between font-space text-[11px] font-bold tracking-widest uppercase text-ink pointer-events-none"
          aria-hidden="true"
        >
          <span>EXPLORE ARCHITECTURAL DIRECTION</span>
          <span>[ HOVER ]</span>
        </motion.div>
      )}

      <Crosshairs
        className="absolute inset-0 z-20"
        color={showRich ? 'border-gold/55' : 'border-ink/40'}
      />
    </motion.article>
  );
}

export default function WhoWeWorkWith({ onOpenInquiry }) {
  const [activeId, setActiveId] = useState(null);
  const isCompactViewport = useMediaQuery(
    '(max-width: 1023px), (hover: none), (pointer: coarse)'
  );
  const shouldReduceMotion = useReducedMotion();

  const handleActivate = (id) => {
    if (activeId !== id) {
      sound.hover();
      setActiveId(id);
    }
  };

  const handleToggleMobile = (id) => {
    sound.click();
    setActiveId((prev) => (prev === id ? null : id));
  };

  const handleStageBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setActiveId(null);
    }
  };

  return (
    <section
      id="industries"
      className="relative py-24 md:py-36 px-6 lg:px-14 bg-cream text-ink bg-grain border-b-2 border-ink overflow-hidden selection:bg-vermilion selection:text-cream"
    >
      {/* Background Halftone */}
      <div className="absolute inset-0 bg-halftone opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-14 pb-8 border-b-2 border-ink flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 font-space text-xs font-bold text-vermilion uppercase tracking-widest mb-3">
              <span className="w-2.5 h-2.5 bg-vermilion inline-block" />
              <span>05 // INDUSTRY-SPECIFIC SOLUTIONS</span>
            </div>

            <h2 className="headline-section uppercase leading-[0.88] tracking-tight">
              BUILT AROUND <br />
              <span className="text-vermilion">REAL BUSINESSES.</span>
            </h2>
          </div>

          <p className="font-sans text-base sm:text-lg text-ink/80 max-w-md leading-relaxed">
            Two distinct worlds, one standard of craft. Every category demands its own cultural language, visual atmosphere, and digital strategy.
          </p>
        </div>

        {/* Balanced Two-Industry Interactive Stage */}
        <div
          onMouseLeave={() => {
            if (!isCompactViewport) setActiveId(null);
          }}
          onBlur={handleStageBlur}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8"
        >
          <RestaurantIndustryCard
            isActive={activeId === 'hospitality'}
            isDimmed={!isCompactViewport && activeId !== null && activeId !== 'hospitality'}
            isCompactViewport={isCompactViewport}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
            onActivate={handleActivate}
            onToggleMobile={handleToggleMobile}
            onOpenInquiry={onOpenInquiry}
          />

          <RealEstateIndustryCard
            isActive={activeId === 'realestate'}
            isDimmed={!isCompactViewport && activeId !== null && activeId !== 'realestate'}
            isCompactViewport={isCompactViewport}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
            onActivate={handleActivate}
            onToggleMobile={handleToggleMobile}
            onOpenInquiry={onOpenInquiry}
          />
        </div>
      </div>
    </section>
  );
}
