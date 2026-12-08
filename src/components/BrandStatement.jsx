import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InkanStamp } from './BrutalistGraphics';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    num: '01',
    title: 'CREATIVE DIRECTION',
    subtitle: 'Ideas with intention.',
  },
  {
    num: '02',
    title: 'MODERN TECHNOLOGY',
    subtitle: 'Built to work.',
  },
  {
    num: '03',
    title: 'MEASURABLE GROWTH',
    subtitle: 'Focused on real business outcomes.',
  },
];

const TICKER_ITEMS = [
  'CREATIVE THINKING',
  'SMARTER TECHNOLOGY',
  'DIGITAL GROWTH',
];

/**
 * Abstract sculptural Akari visual composition with multi-plane depth,
 * directional lighting gradients, translucent vermilion forms, and a tactile brushstroke.
 */
function AkariSculpturalAnchor({
  wrapperRef,
  backLayerRef,
  midLayerRef,
  frontLayerRef,
  orbitRingRef,
  driftMarkRef,
}) {
  return (
    <div
      ref={wrapperRef}
      className="relative w-full max-w-[460px] mx-auto aspect-[4/4.3] select-none"
      style={{ perspective: '1000px' }}
      aria-hidden="true"
    >
      {/* Subtle low-opacity warm red directional atmosphere behind sculpture */}
      <div
        className="absolute -inset-6 pointer-events-none rounded-full"
        style={{
          background:
            'radial-gradient(circle at 54% 46%, rgba(200, 62, 23, 0.2) 0%, rgba(200, 62, 23, 0.07) 42%, rgba(33, 27, 24, 0) 72%)',
        }}
      />

      {/* Layer 1 (Deep): Architectural paper/ink monolith slab & technical ring */}
      <div
        ref={backLayerRef}
        className="stmt-visual-piece absolute inset-4 will-change-transform"
      >
        <div
          className="w-full h-full border border-cream/15 relative overflow-hidden"
          style={{
            background:
              'linear-gradient(145deg, rgba(44, 36, 32, 0.92) 0%, rgba(22, 18, 16, 0.96) 68%, rgba(16, 13, 11, 1) 100%)',
            boxShadow:
              'inset 1px 1px 0 rgba(244, 235, 221, 0.14), 0 32px 64px -20px rgba(0, 0, 0, 0.72)',
          }}
        >
          {/* Subtle fine paper grain inside monolith */}
          <div className="absolute inset-0 bg-grain-dark opacity-70 pointer-events-none" />

          {/* Faint circular technical markings */}
          <svg
            viewBox="0 0 400 430"
            className="w-full h-full opacity-55"
            fill="none"
          >
            <g ref={orbitRingRef} style={{ transformOrigin: '205px 215px' }}>
              <circle
                cx="205"
                cy="215"
                r="146"
                stroke="rgba(181, 154, 105, 0.24)"
                strokeWidth="0.9"
                strokeDasharray="3 8"
              />
              <circle
                cx="205"
                cy="215"
                r="112"
                stroke="rgba(244, 235, 221, 0.12)"
                strokeWidth="0.8"
              />
              <line
                x1="205"
                y1="52"
                x2="205"
                y2="72"
                stroke="rgba(181, 154, 105, 0.45)"
                strokeWidth="1"
              />
              <line
                x1="205"
                y1="358"
                x2="205"
                y2="378"
                stroke="rgba(181, 154, 105, 0.45)"
                strokeWidth="1"
              />
            </g>

            {/* Hairline architectural cross-axis */}
            <line
              x1="36"
              y1="215"
              x2="364"
              y2="215"
              stroke="rgba(244, 235, 221, 0.08)"
              strokeWidth="0.8"
            />
            <line
              x1="205"
              y1="36"
              x2="205"
              y2="394"
              stroke="rgba(244, 235, 221, 0.08)"
              strokeWidth="0.8"
            />
          </svg>

          {/* Corner registration ticks */}
          <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-gold/50" />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-gold/50" />
          <span className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-gold/50" />
          <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-gold/50" />
        </div>
      </div>

      {/* Layer 2 (Mid): Layered translucent vermilion geometric planes with directional lighting */}
      <div
        ref={midLayerRef}
        className="stmt-visual-piece absolute inset-0 pointer-events-none will-change-transform"
      >
        <svg viewBox="0 0 420 450" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="akariPlanePrimary" x1="15%" y1="10%" x2="88%" y2="92%">
              <stop offset="0%" stopColor="#EC6B3E" stopOpacity="0.88" />
              <stop offset="52%" stopColor="#C83E17" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#4E1608" stopOpacity="0.45" />
            </linearGradient>

            <linearGradient id="akariPlaneGlass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F4EBDD" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#C83E17" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#211B18" stopOpacity="0.18" />
            </linearGradient>

            <radialGradient id="akariOrbCore" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#F4EBDD" stopOpacity="0.55" />
              <stop offset="30%" stopColor="#E05326" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#9E2A0B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#2E1109" stopOpacity="0.95" />
            </radialGradient>
          </defs>

          {/* Back canted architectural shard */}
          <polygon
            points="110,74 316,104 282,344 82,302"
            fill="url(#akariPlaneGlass)"
            stroke="rgba(244, 235, 221, 0.22)"
            strokeWidth="1"
          />

          {/* Sculptural illuminated vermilion sphere / disc */}
          <circle
            cx="222"
            cy="208"
            r="96"
            fill="url(#akariOrbCore)"
          />
          <circle
            cx="222"
            cy="208"
            r="96"
            stroke="rgba(244, 235, 221, 0.28)"
            strokeWidth="1"
          />

          {/* Translucent foreground architectural prism overlapping sphere */}
          <polygon
            points="148,148 334,126 304,334 128,368"
            fill="url(#akariPlanePrimary)"
            style={{ mixBlendMode: 'screen' }}
          />
          <polygon
            points="148,148 334,126 304,334 128,368"
            stroke="rgba(244, 235, 221, 0.35)"
            strokeWidth="0.9"
          />
        </svg>
      </div>

      {/* Layer 3 (Foreground): Expressive sculptural vermilion brushstroke & precision gold frame */}
      <div
        ref={frontLayerRef}
        className="stmt-visual-piece absolute inset-0 pointer-events-none will-change-transform"
      >
        <svg viewBox="0 0 420 450" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="akariBrushSheen" x1="0%" y1="20%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#F0784D" />
              <stop offset="48%" stopColor="#C83E17" />
              <stop offset="100%" stopColor="#7C2008" />
            </linearGradient>
            <filter id="akariBrushShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#0D0A09" floodOpacity="0.65" />
            </filter>
          </defs>

          {/* Sculptural brushstroke sweeping diagonally across the geometric planes */}
          <g className="stmt-brush-sweep" filter="url(#akariBrushShadow)">
            <path
              className="stmt-brush-stroke"
              d="M52 292C96 226 168 176 246 154C294 140 342 136 376 144C348 162 294 178 242 204C178 236 124 282 78 330C66 322 56 308 52 292Z"
              fill="url(#akariBrushSheen)"
            />
            <path
              className="stmt-brush-stroke"
              d="M72 284C132 222 214 176 346 146"
              stroke="rgba(244, 235, 221, 0.5)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              className="stmt-brush-stroke"
              d="M96 312C152 256 228 214 316 184"
              stroke="#5A1505"
              strokeOpacity="0.7"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>

          {/* Crisp floating muted-gold precision frame & datum accent */}
          <rect
            x="64"
            y="84"
            width="284"
            height="284"
            stroke="#B59A69"
            strokeOpacity="0.48"
            strokeWidth="1"
          />
          <line
            x1="44"
            y1="368"
            x2="376"
            y2="368"
            stroke="rgba(244, 235, 221, 0.25)"
            strokeWidth="0.9"
          />
          <circle cx="348" cy="84" r="3.5" fill="#C83E17" />
        </svg>
      </div>

      {/* Slowly drifting micro editorial metadata anchored to the sculpture */}
      <div
        ref={driftMarkRef}
        className="stmt-visual-piece absolute -bottom-2 right-2 sm:right-4 bg-ink-deep/95 border border-gold/45 px-3 py-1.5 flex items-center gap-3 font-space text-[10px] tracking-widest uppercase text-cream/85 shadow-xl"
      >
        <span className="w-1.5 h-1.5 bg-vermilion inline-block" />
        <span>FORM // 02</span>
        <span className="text-gold">CREATIVE × TECH</span>
      </div>
    </div>
  );
}

export default function BrandStatement() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const visualWrapRef = useRef(null);
  const backLayerRef = useRef(null);
  const midLayerRef = useRef(null);
  const frontLayerRef = useRef(null);
  const orbitRingRef = useRef(null);
  const driftMarkRef = useRef(null);
  const principleIntroRef = useRef(null);
  const pillarsRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // 1. Staggered clip-path reveal on manifesto headline lines
      gsap.fromTo(
        '.stmt-clip-line',
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          y: 36,
          opacity: 0,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 2. Sculptural visual anchor assembly reveal
      gsap.fromTo(
        '.stmt-visual-piece',
        {
          opacity: 0,
          y: 28,
          scale: 0.94,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.15,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: visualWrapRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 2.5 Sculptural brushstroke directional sweep reveal
      gsap.fromTo(
        '.stmt-brush-sweep',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          delay: 0.32,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: visualWrapRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 3. Continuous slow cinematic motion on sculpture layers & orbit ring
      if (orbitRingRef.current) {
        gsap.to(orbitRingRef.current, {
          rotation: 360,
          duration: 48,
          repeat: -1,
          ease: 'none',
        });
      }

      if (midLayerRef.current) {
        gsap.to(midLayerRef.current, {
          y: -10,
          rotation: 1.4,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (driftMarkRef.current) {
        gsap.to(driftMarkRef.current, {
          y: -7,
          x: -4,
          duration: 4.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // 4. Guiding principle lead-in reveal
      if (principleIntroRef.current) {
        gsap.fromTo(
          principleIntroRef.current,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: principleIntroRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      // 5. Three editorial principles sequential scroll entrance
      if (pillarsRef.current) {
        gsap.fromTo(
          '.stmt-pillar',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    // 6. Smooth cursor parallax for the sculptural visual anchor (desktop fine pointers)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const sectionEl = sectionRef.current;

    if (!canHover || !sectionEl) {
      return () => ctx.revert();
    }

    const backX = gsap.quickTo(backLayerRef.current, 'x', { duration: 0.9, ease: 'power3.out' });
    const backY = gsap.quickTo(backLayerRef.current, 'y', { duration: 0.9, ease: 'power3.out' });
    const midX = gsap.quickTo(midLayerRef.current, 'x', { duration: 0.85, ease: 'power3.out' });
    const midY = gsap.quickTo(midLayerRef.current, 'y', { duration: 0.85, ease: 'power3.out' });
    const frontX = gsap.quickTo(frontLayerRef.current, 'x', { duration: 0.75, ease: 'power3.out' });
    const frontY = gsap.quickTo(frontLayerRef.current, 'y', { duration: 0.75, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      backX(nx * -8);
      backY(ny * -6);
      midX(nx * 10);
      midY(ny * 8);
      frontX(nx * 18);
      frontY(ny * 14);
    };

    const handleMouseLeave = () => {
      backX(0);
      backY(0);
      midX(0);
      midY(0);
      frontX(0);
      frontY(0);
    };

    sectionEl.addEventListener('mousemove', handleMouseMove, { passive: true });
    sectionEl.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      sectionEl.removeEventListener('mousemove', handleMouseMove);
      sectionEl.removeEventListener('mouseleave', handleMouseLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative pt-20 md:pt-28 pb-0 bg-ink text-cream border-b-2 border-ink overflow-hidden selection:bg-vermilion selection:text-cream"
    >
      {/* Subtle Paper Grain & Atmospheric Ink Depth */}
      <div className="absolute inset-0 bg-grain-dark opacity-90 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 76% 36%, rgba(200, 62, 23, 0.11) 0%, rgba(33, 27, 24, 0) 70%)',
        }}
      />

      {/* Thin Editorial Grid Lines & Faint Technical Markings */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-[61%] w-[1px] bg-cream/[0.07] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-14 left-6 right-6 h-[1px] bg-gold/10 pointer-events-none"
        />

        {/* Subtle Corner Registration Marks */}
        <div aria-hidden="true" className="hidden md:block pointer-events-none">
          <span className="absolute top-0 left-6 lg:left-14 text-gold/40 font-mono text-xs leading-none">+</span>
          <span className="absolute top-0 right-6 lg:right-14 text-gold/40 font-mono text-xs leading-none">+</span>
        </div>

        {/* Top Editorial Index Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-cream/20 mb-12 md:mb-16 font-space text-[11px] sm:text-xs tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-vermilion inline-block shrink-0" />
            <span className="text-vermilion font-bold">02 // BRAND STATEMENT</span>
            <span className="text-cream/45 hidden sm:inline">[STUDIO MANIFESTO]</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gold/80 hidden md:inline font-mono text-[10px]">
              35.6762° N // 139.6503° E
            </span>
            <span className="text-cream/60 text-[10px] font-bold">AKARI STUDIOS</span>
          </div>
        </div>

        {/* ASYMMETRIC EDITORIAL MANIFESTO: Left ~60-65% Typography / Right ~35-40% Sculptural Anchor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left 7 Cols (~58-62%): Oversized Manifesto Typography */}
          <div ref={headlineRef} className="lg:col-span-7 select-none space-y-4">
            <div className="flex items-center gap-3 font-space text-[10px] sm:text-[11px] tracking-[0.22em] text-gold uppercase">
              <span className="w-8 h-[1px] bg-gold/60 inline-block" />
              <span>MANIFESTO — 02</span>
            </div>

            <h2 className="uppercase">
              <span className="block overflow-hidden py-1 -my-1">
                <span className="stmt-clip-line block font-anton text-[clamp(2.85rem,6vw,6.2rem)] leading-[0.86] text-cream tracking-tight">
                  GOOD IDEAS
                </span>
              </span>

              <span className="block overflow-hidden py-1 -my-1 pl-4 sm:pl-10 lg:pl-14 mt-1.5 sm:mt-2">
                <span className="stmt-clip-line flex items-center gap-4 sm:gap-6 font-anton text-[clamp(2.85rem,6vw,6.2rem)] leading-[0.86] text-cream/95 tracking-tight">
                  <span>DESERVE</span>
                  <span className="hidden sm:inline-flex items-center gap-2 font-space text-[10px] tracking-[0.2em] text-gold/80 font-semibold border border-gold/30 px-2.5 py-1 translate-y-[-0.1em]">
                    INTENT × CRAFT
                  </span>
                </span>
              </span>

              <span className="block overflow-hidden py-2 -my-2 mt-2 sm:mt-3">
                <span
                  className="stmt-clip-line flex items-baseline gap-4 sm:gap-6 flex-wrap font-anton text-[clamp(3.05rem,6.5vw,6.85rem)] leading-[0.85] tracking-tight"
                  style={{ color: '#C83E17' }}
                >
                  <span className="relative inline-block">
                    BOLD EXECUTION.
                    <span
                      aria-hidden="true"
                      className="block h-[3px] w-full mt-2 bg-gradient-to-r from-[#C83E17] via-[#E05326] to-transparent"
                    />
                  </span>
                  <span className="inline-block translate-y-[-0.18em] sm:translate-y-[-0.24em]">
                    <InkanStamp size="sm" />
                  </span>
                </span>
              </span>
            </h2>
          </div>

          {/* Right 5 Cols (~38-42%): Abstract Sculptural Akari Visual Anchor */}
          <div className="lg:col-span-5 relative pt-2 lg:pt-0">
            <AkariSculpturalAnchor
              wrapperRef={visualWrapRef}
              backLayerRef={backLayerRef}
              midLayerRef={midLayerRef}
              frontLayerRef={frontLayerRef}
              orbitRingRef={orbitRingRef}
              driftMarkRef={driftMarkRef}
            />
          </div>
        </div>

        {/* GUIDING PRINCIPLE — Editorial Statement & Three Structured Pillars */}
        <div className="mt-16 md:mt-24 pt-12 md:pt-14 border-t border-cream/20">
          {/* Guiding Principle Statement (Unboxed, strong editorial typography) */}
          <div
            ref={principleIntroRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start pb-12 md:pb-14 border-b border-cream/15"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="font-space text-xs font-bold text-vermilion uppercase tracking-widest flex items-center gap-2.5">
                <span className="w-2 h-2 bg-vermilion inline-block" />
                <span>THE GUIDING PRINCIPLE</span>
              </div>
              <p className="font-space text-[11px] text-gold/80 uppercase tracking-[0.18em]">
                STRATEGY · DESIGN · ENGINEERING
              </p>
            </div>

            <div className="lg:col-span-8 relative lg:pl-8 lg:border-l lg:border-gold/30">
              <p className="font-sans text-xl sm:text-2xl md:text-[1.72rem] text-cream font-medium leading-[1.35] tracking-tight max-w-3xl">
                We believe every business deserves a digital presence that reflects its potential.{' '}
                <span className="text-cream/75">
                  We combine strategic thinking, creativity and technology to make that happen.
                </span>
              </p>
            </div>
          </div>

          {/* Three Structured Editorial Principles (No generic boxes) */}
          <div
            ref={pillarsRef}
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-cream/15 pt-2"
          >
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.num}
                className={`stmt-pillar py-8 md:py-10 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                    ? 'md:px-8'
                    : 'md:pl-8'
                } relative group`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="font-anton text-5xl sm:text-6xl leading-none text-cream/20 group-hover:text-vermilion transition-colors duration-500">
                    {item.num}
                  </span>
                  <span className="font-space text-[10px] tracking-[0.2em] uppercase text-gold/75 pt-1">
                    PILLAR // {item.num}
                  </span>
                </div>

                <div className="h-[1px] w-10 bg-vermilion mb-4 transition-all duration-500 group-hover:w-16" />

                <h3 className="font-space text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-cream mb-2">
                  {item.title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-cream/70 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REFINED SEAMLESS BOTTOM TICKER */}
      <div className="relative w-full overflow-hidden py-4 mt-12 md:mt-16 border-y border-cream/20 bg-ink-deep text-cream">
        {/* Subtle edge vignette so ticker glides cleanly out of the canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-ink-deep to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-ink-deep to-transparent"
        />

        <div className="flex w-fit animate-marquee" style={{ animationDuration: '26s' }}>
          {[0, 1, 2, 3].map((copyIdx) => (
            <div key={copyIdx} className="flex shrink-0 items-center">
              {TICKER_ITEMS.map((text, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 whitespace-nowrap px-6 font-anton text-xl sm:text-2xl md:text-3xl tracking-wide uppercase"
                >
                  <span className="text-cream/95">{text}</span>
                  <span
                    className="text-lg sm:text-xl font-space font-bold"
                    style={{ color: '#C83E17' }}
                    aria-hidden="true"
                  >
                    ✳
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
