import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrushStroke,
  Crosshairs,
  DotMatrix,
  InkanStamp,
  SeigaihaPattern,
  VerticalJapaneseGuide,
} from './BrutalistGraphics';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    num: '01',
    title: 'CREATIVE DIRECTION',
    subtitle: 'Ideas with intention.',
    code: 'INTENT // 01',
    offsetClass: 'lg:w-[86%]',
    numVariant: 'vermilion',
    symbol: '○',
  },
  {
    num: '02',
    title: 'MODERN TECHNOLOGY',
    subtitle: 'Built to work.',
    code: 'SYSTEM // 02',
    offsetClass: 'lg:ml-auto lg:w-[88%]',
    numVariant: 'cream-block',
    symbol: '↗',
  },
  {
    num: '03',
    title: 'MEASURABLE GROWTH',
    subtitle: 'Focused on real business outcomes.',
    code: 'OUTCOME // 03',
    offsetClass: 'lg:w-[94%]',
    numVariant: 'gold',
    symbol: '✦',
  },
];

const TICKER_ITEMS = [
  'CREATIVE THINKING',
  'SMARTER TECHNOLOGY',
  'DIGITAL GROWTH',
];

/**
 * Right-side brutalist editorial poster collage built from Akari's own visual DNA:
 * cropped studio print photography, contrasting cream & vermilion blocks,
 * halftone dot matrices, Seigaiha pattern, brush strokes, and registration marks.
 */
function EditorialPosterCollage({
  collageRef,
  posterPlateRef,
  vermilionTicketRef,
  numeralRef,
  brushOverlayRef,
}) {
  return (
    <div
      ref={collageRef}
      className="relative w-full max-w-[440px] lg:max-w-none mx-auto pt-4 pb-10 px-2 sm:px-4 select-none"
    >
      {/* Top-left Dot Matrix halftone bleed */}
      <div
        aria-hidden="true"
        className="stmt-poster-item absolute -top-2 -left-2 sm:-left-4 z-0 pointer-events-none"
      >
        <DotMatrix cols={8} rows={5} dotColor="bg-gold/45" />
      </div>

      {/* Bottom-right Dot Matrix bleed */}
      <div
        aria-hidden="true"
        className="stmt-poster-item absolute bottom-2 right-0 z-0 pointer-events-none hidden sm:block"
      >
        <DotMatrix cols={6} rows={4} dotColor="bg-vermilion/55" />
      </div>

      {/* Primary Contrast Poster Plate (Warm Cream on Deep Ink) */}
      <div
        ref={posterPlateRef}
        className="stmt-poster-item relative z-10 border-2 border-ink bg-cream text-ink p-4 sm:p-5 shadow-[10px_10px_0px_#C83E17] will-change-transform"
      >
        <Crosshairs className="absolute inset-0" color="border-ink" />

        {/* Plate Masthead */}
        <div className="flex items-center justify-between pb-2.5 mb-3 border-b-2 border-ink font-space text-[10px] font-bold tracking-widest uppercase">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#C83E17] inline-block" />
            <span>PLATE 02 // MANIFESTO</span>
          </span>
          <span className="font-mono text-ink/70">NO. 002</span>
        </div>

        {/* Cropped Brand Artwork Frame with Vermilion Duotone Accent Band */}
        <div className="relative border-2 border-ink bg-ink overflow-hidden aspect-[4/4.2]">
          <img
            src="/hero-art.jpg"
            alt="Akari Studios brutalist editorial print detail"
            className="w-full h-full object-cover object-center grayscale contrast-125 scale-105"
          />

          {/* Bold Akari Vermilion Graphic Band slicing across the print */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-16 sm:w-20 h-full bg-[#C83E17]/85 mix-blend-multiply pointer-events-none"
          />

          {/* Top-right Seigaiha wave pattern stamp inside frame */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-28 h-20 opacity-85 pointer-events-none overflow-hidden bg-ink/80 border-b-2 border-l-2 border-cream/30"
          >
            <SeigaihaPattern className="w-full h-full" stroke="#F4EBDD" strokeWidth={1.4} />
          </div>

          {/* Left vertical print crop label */}
          <div
            aria-hidden="true"
            className="absolute top-3 left-3 bg-ink text-cream px-2 py-1 border border-cream/30 font-space text-[9px] font-bold tracking-[0.2em] uppercase"
          >
            EXPRESSIVE BRUTALISM
          </div>

          {/* Deliberately Cropped Oversized Poster Numeral "02" */}
          <div
            ref={numeralRef}
            aria-hidden="true"
            className="absolute -bottom-5 -right-2 pointer-events-none will-change-transform"
          >
            <span className="font-anton italic text-[7.5rem] sm:text-[9.5rem] leading-[0.8] text-cream tracking-tighter drop-shadow-[4px_4px_0px_#C83E17]">
              02
            </span>
          </div>
        </div>

        {/* Plate Footer Specs */}
        <div className="pt-3 mt-3 border-t border-ink/25 flex items-center justify-between font-space text-[10px] font-bold uppercase tracking-wider text-ink/80">
          <span>DIRECTION × SYSTEMS</span>
          <span className="font-mono text-[#C83E17]">TOKYO // GLOBAL</span>
        </div>
      </div>

      {/* Overlapping Vermilion Editorial Ticket (Canted Stamp Block) */}
      <div
        ref={vermilionTicketRef}
        className="stmt-poster-item relative z-20 -mt-10 sm:-mt-12 mr-4 sm:mr-10 -ml-1 sm:-ml-6 -rotate-2 bg-[#C83E17] text-cream border-2 border-ink p-4 sm:p-5 shadow-[8px_8px_0px_#211B18] will-change-transform"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="bg-cream px-2.5 py-1 border border-ink inline-flex items-center">
            <img
              src="/logo1.png"
              alt="Akari Studios"
              className="h-5 sm:h-6 w-auto object-contain"
            />
          </div>

          <div className="flex items-center gap-2 font-space text-[10px] font-bold tracking-widest uppercase">
            <span>信念</span>
            <span className="w-6 h-[1px] bg-cream/70 inline-block" />
            <span>→</span>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-cream/30 flex items-end justify-between gap-3">
          <div>
            <div className="font-anton text-xl sm:text-2xl leading-none tracking-tight uppercase">
              BUILT WITH SPINE.
            </div>
            <div className="font-space text-[10px] tracking-[0.16em] uppercase text-cream/85 mt-1">
              NO TEMPLATES · NO FILLER
            </div>
          </div>
          <span className="font-serif text-2xl font-black leading-none text-ink bg-cream px-2 py-1 border border-ink">
            朱
          </span>
        </div>
      </div>

      {/* Expressive Painterly Brush Stroke accent bridging the collage edge */}
      <div
        ref={brushOverlayRef}
        aria-hidden="true"
        className="stmt-poster-item absolute -bottom-1 right-6 sm:right-12 w-40 sm:w-52 z-30 pointer-events-none will-change-transform"
      >
        <BrushStroke className="w-full h-auto" color="#B59A69" />
      </div>
    </div>
  );
}

export default function BrandStatement() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const collageRef = useRef(null);
  const posterPlateRef = useRef(null);
  const vermilionTicketRef = useRef(null);
  const numeralRef = useRef(null);
  const brushOverlayRef = useRef(null);
  const headlineBrushRef = useRef(null);
  const principleIntroRef = useRef(null);
  const ledgerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // 1. Staggered masked clip-path reveal on manifesto headline lines
      gsap.fromTo(
        '.stmt-mask-line',
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          y: 44,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 0.95,
          stagger: 0.13,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      // 2. Canted DESERVE block & headline brush wipe
      gsap.fromTo(
        '.stmt-canted-tag',
        { x: -24, opacity: 0, rotate: -5 },
        {
          x: 0,
          opacity: 1,
          rotate: -2,
          duration: 0.85,
          delay: 0.28,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      if (headlineBrushRef.current) {
        gsap.fromTo(
          headlineBrushRef.current,
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            delay: 0.42,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // 3. Editorial Poster Collage layered entrance
      gsap.fromTo(
        '.stmt-poster-item',
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: collageRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 4. Subtle scroll-scrub depth across poster plate vs overlapping ticket
      if (posterPlateRef.current && vermilionTicketRef.current) {
        gsap.to(posterPlateRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.to(vermilionTicketRef.current, {
          y: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // 5. Guiding principle & editorial ledger sequential reveal
      if (principleIntroRef.current) {
        gsap.fromTo(
          principleIntroRef.current,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: principleIntroRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (ledgerRef.current) {
        gsap.fromTo(
          '.stmt-ledger-row',
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ledgerRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.stmt-ledger-rule',
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.9,
            stagger: 0.16,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ledgerRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    // 6. Subtle pointer parallax on the right-side print collage (desktop fine pointers)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const sectionEl = sectionRef.current;

    if (!canHover || !sectionEl) {
      return () => ctx.revert();
    }

    const plateX = gsap.quickTo(posterPlateRef.current, 'x', { duration: 0.8, ease: 'power3.out' });
    const ticketX = gsap.quickTo(vermilionTicketRef.current, 'x', { duration: 0.7, ease: 'power3.out' });
    const numX = gsap.quickTo(numeralRef.current, 'x', { duration: 0.75, ease: 'power3.out' });
    const brushX = gsap.quickTo(brushOverlayRef.current, 'x', { duration: 0.65, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      const rect = sectionEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;

      plateX(nx * -8);
      ticketX(nx * 14);
      numX(nx * 10);
      brushX(nx * 18);
    };

    const handleMouseLeave = () => {
      plateX(0);
      ticketX(0);
      numX(0);
      brushX(0);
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
      className="relative pt-16 md:pt-24 pb-0 bg-ink text-cream border-b-2 border-ink overflow-hidden selection:bg-vermilion selection:text-cream"
    >
      {/* Print-inspired Paper Grain & Faint Halftone Dot Texture */}
      <div className="absolute inset-0 bg-grain-dark opacity-90 pointer-events-none" />
      <div className="absolute inset-0 bg-halftone-light opacity-[0.06] pointer-events-none" />

      {/* Vertical Japanese Editorial Margin Annotation */}
      <VerticalJapaneseGuide
        text="信 念 • ボ ー ル ド 実 行"
        color="text-gold/75"
        lineColor="bg-gold/25"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-14 relative z-10 md:pl-14 lg:pl-20">
        {/* Technical Editorial Grid Hairlines & Registration Marks */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-[60%] w-[1px] bg-cream/15 pointer-events-none"
        />

        {/* Top Print-Index Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-cream/25 mb-10 md:mb-14 font-space text-[11px] sm:text-xs tracking-widest uppercase">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-[#C83E17] inline-block shrink-0" />
            <span className="text-[#C83E17] font-bold">02 // BRAND STATEMENT</span>
            <span className="text-cream/45 hidden sm:inline">[STUDIO MANIFESTO]</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gold font-mono text-[10px] hidden sm:inline">
              ISSUE 02 · PRINT &amp; CODE
            </span>
            <span className="font-serif text-base font-black text-[#C83E17]">信念</span>
            <span className="text-cream/70 font-bold text-[10px]">AKARI STUDIOS</span>
          </div>
        </div>

        {/* ASYMMETRIC POSTER COMPOSITION: Left ~60% Typography / Right ~40% Editorial Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center relative">
          {/* Left 7 Cols (~60%): Oversized Typography as Graphic Design */}
          <div ref={headlineRef} className="lg:col-span-7 relative select-none">
            {/* Ghost Cropped Background Numeral for Poster Scale Tension */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-10 -left-6 font-anton text-[12rem] lg:text-[15rem] leading-none text-cream/[0.04] pointer-events-none select-none"
            >
              02
            </div>

            <div className="relative z-10 space-y-2 sm:space-y-3">
              {/* Top Micro-tag + Technical Arrow */}
              <div className="flex items-center gap-3 font-space text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-gold uppercase pb-2">
                <span>MANIFESTO</span>
                <span className="w-10 h-[1px] bg-gold/60 inline-block" />
                <span>↘</span>
              </div>

              <h2 className="uppercase">
                {/* LINE 1: GOOD IDEAS (Flush left, tight condensed Anton) */}
                <span className="block overflow-hidden py-1 -my-1">
                  <span className="stmt-mask-line block font-anton text-[clamp(3.15rem,7.2vw,6.8rem)] leading-[0.84] text-cream tracking-tight">
                    GOOD IDEAS
                  </span>
                </span>

                {/* LINE 2: DESERVE (Offset right + overlapping canted Vermilion graphic stamp) */}
                <span className="relative block pt-2 sm:pt-3">
                  <span className="stmt-canted-tag inline-flex items-center gap-2 -rotate-2 bg-[#C83E17] text-cream border-2 border-cream px-2.5 py-0.5 font-space text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase shadow-[4px_4px_0px_#F4EBDD] mb-2 sm:mb-0 sm:mr-4 align-middle">
                    <span>02 // NO COMPROMISE</span>
                  </span>

                  <span className="inline-block overflow-hidden py-1 -my-1 align-middle">
                    <span className="stmt-mask-line inline-block font-anton text-[clamp(3.15rem,7.2vw,6.8rem)] leading-[0.84] text-cream tracking-tight">
                      DESERVE
                    </span>
                  </span>
                </span>

                {/* LINE 3: BOLD EXECUTION. (Strongest visual anchor: Cream/Vermilion contrast block + oversized vermilion + BrushStroke) */}
                <span className="relative block pt-3 sm:pt-4">
                  <span className="block overflow-hidden py-2 -my-2">
                    <span className="stmt-mask-line flex flex-wrap items-baseline gap-3 sm:gap-5">
                      <span className="inline-block bg-cream text-ink border-2 border-ink px-3 sm:px-5 py-0.5 shadow-[6px_6px_0px_#C83E17] font-anton italic text-[clamp(3.25rem,7.6vw,7.2rem)] leading-[0.84] tracking-tight">
                        BOLD
                      </span>
                      <span
                        className="font-anton text-[clamp(3.35rem,7.8vw,7.45rem)] leading-[0.84] tracking-tight"
                        style={{ color: '#C83E17' }}
                      >
                        EXECUTION.
                      </span>
                      <span className="inline-block translate-y-[-0.15em] sm:translate-y-[-0.22em]">
                        <InkanStamp size="sm" />
                      </span>
                    </span>
                  </span>

                  {/* Painterly Cream Brush Underline beneath BOLD EXECUTION. */}
                  <div
                    ref={headlineBrushRef}
                    aria-hidden="true"
                    className="mt-3 sm:mt-4 ml-12 sm:ml-36 w-48 sm:w-72 md:w-80 pointer-events-none"
                  >
                    <BrushStroke className="w-full h-auto" color="#F4EBDD" />
                  </div>
                </span>
              </h2>
            </div>
          </div>

          {/* Right 5 Cols (~40%): Brutalist Brand Editorial Collage */}
          <div className="lg:col-span-5 relative">
            <EditorialPosterCollage
              collageRef={collageRef}
              posterPlateRef={posterPlateRef}
              vermilionTicketRef={vermilionTicketRef}
              numeralRef={numeralRef}
              brushOverlayRef={brushOverlayRef}
            />
          </div>
        </div>

        {/* GUIDING PRINCIPLE — Expressive Print Spread (No generic bordered box) */}
        <div className="mt-16 md:mt-24 pt-10 md:pt-12 border-t-2 border-cream/25">
          <div
            ref={principleIntroRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start pb-12 border-b-2 border-cream/20"
          >
            <div className="lg:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2 bg-cream text-ink px-3 py-1 font-space text-[11px] font-bold uppercase tracking-widest border border-ink shadow-[4px_4px_0px_#C83E17]">
                <span>02.A // GUIDING PRINCIPLE</span>
              </div>
              <div className="font-space text-[11px] text-gold uppercase tracking-[0.2em] pt-1 flex items-center gap-2">
                <span>STRATEGY</span>
                <span className="text-[#C83E17]">×</span>
                <span>CREATIVITY</span>
                <span className="text-[#C83E17]">×</span>
                <span>TECHNOLOGY</span>
              </div>
            </div>

            <div className="lg:col-span-8 relative">
              <p className="font-sans text-xl sm:text-2xl md:text-[1.85rem] text-cream font-medium leading-[1.3] tracking-tight">
                We believe every business deserves a digital presence that{' '}
                <span className="underline decoration-[#C83E17] decoration-2 underline-offset-4 text-cream">
                  reflects its potential
                </span>
                . We combine strategic thinking, creativity and technology to make that happen.
              </p>
            </div>
          </div>

          {/* THREE PRINCIPLES — Asymmetric Editorial Ledger Rows (No generic 3-column SaaS cards) */}
          <div ref={ledgerRef} className="py-6 md:py-10 space-y-2">
            {PRINCIPLES.map((item) => {
              const numStyles =
                item.numVariant === 'cream-block'
                  ? 'bg-cream text-ink border-2 border-ink px-3 py-0.5 shadow-[4px_4px_0px_#C83E17]'
                  : item.numVariant === 'gold'
                  ? 'text-gold'
                  : 'text-[#C83E17]';

              return (
                <div
                  key={item.num}
                  className={`stmt-ledger-row ${item.offsetClass} py-5 sm:py-6 border-b border-cream/15 last:border-b-0 group`}
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 md:gap-8">
                    {/* Left: Oversized Number + Title */}
                    <div className="flex items-baseline gap-4 sm:gap-6 shrink-0">
                      <span
                        className={`font-anton text-5xl sm:text-6xl md:text-7xl leading-none tracking-tight ${numStyles}`}
                      >
                        {item.num}
                      </span>

                      <div className="space-y-1">
                        <div className="font-space text-[10px] tracking-[0.22em] uppercase text-cream/45">
                          {item.code}
                        </div>
                        <h3 className="font-anton text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-cream group-hover:text-[#C83E17] transition-colors duration-300">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Center: Kinetic Technical Hairline Rule */}
                    <div
                      aria-hidden="true"
                      className="stmt-ledger-rule hidden lg:block flex-1 h-[1px] bg-cream/25 group-hover:bg-[#C83E17] transition-colors duration-300 mx-4"
                    />

                    {/* Right: Supporting Line + Graphic Marker */}
                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                      <p className="font-sans text-base sm:text-lg text-cream/85 font-medium">
                        {item.subtitle}
                      </p>
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 border border-cream/30 flex items-center justify-center font-space text-sm text-gold group-hover:bg-[#C83E17] group-hover:text-cream group-hover:border-[#C83E17] group-hover:translate-x-1 transition-all duration-300"
                      >
                        {item.symbol}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* HIGH-CONTRAST VERMILION KINETIC TICKER BAND */}
      <div className="relative w-full overflow-hidden py-3.5 sm:py-4 mt-10 md:mt-14 border-t-2 border-cream/30 bg-[#C83E17] text-cream">
        <div className="flex w-fit animate-marquee" style={{ animationDuration: '24s' }}>
          {[0, 1, 2, 3].map((copyIdx) => (
            <div key={copyIdx} className="flex shrink-0 items-center">
              {TICKER_ITEMS.map((text, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 whitespace-nowrap px-5 sm:px-7 font-anton text-2xl sm:text-3xl tracking-wide uppercase"
                >
                  <span className="text-cream">{text}</span>
                  <span
                    className="text-xl sm:text-2xl font-space font-bold text-ink"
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
