/**
 * ============================================================================
 * HERO BANNER SWITCH GUIDE (Abhinandan Gifting)
 * ----------------------------------------------------------------------------
 * Active right now : [OPTION B] Editorial Hero Banner (New Layout)
 * Preserved below  : [OPTION A] Animated Ribbon & Split Curtain Hero Banner
 *
 * How to switch back to OLD Animated Hero Banner ([OPTION A]):
 *   1. Select everything inside "[OPTION B] ACTIVE EDITORIAL HERO BANNER START"
 *      to "[OPTION B] ACTIVE EDITORIAL HERO BANNER END" and comment it out
 *      (VS Code shortcut: Select lines -> Press Ctrl + /).
 *   2. Select everything inside "[OPTION A] OLD ANIMATED RIBBON HERO BANNER START"
 *      to "[OPTION A] OLD ANIMATED RIBBON HERO BANNER END" and uncomment it
 *      (VS Code shortcut: Select lines -> Press Ctrl + /).
 * ============================================================================
 */

// === [OPTION B] ACTIVE EDITORIAL HERO BANNER START ===
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Cake, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function WeddingRingsIcon({ className }) {
  return (
    <svg viewBox="0 0 28 24" fill="none" className={className} aria-hidden="true">
      <circle cx="10.5" cy="14" r="6" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="17.5" cy="14" r="6" stroke="currentColor" strokeWidth="1.45" />
      <path d="M10.5 6.5L12 4.5H9L10.5 6.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="M8.5 8L10.5 6.5L12.5 8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

function FestiveDiyaIcon({ className }) {
  return (
    <svg viewBox="0 0 28 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 3.5C15.8 5.8 16.5 7.5 16.5 9C16.5 10.4 15.4 11.5 14 11.5C12.6 11.5 11.5 10.4 11.5 9C11.5 7.5 12.2 5.8 14 3.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 13.5C6.2 18.2 9.8 20.5 14 20.5C18.2 20.5 21.8 18.2 23.5 13.5H4.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M9.5 17C11 18.2 17 18.2 18.5 17" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const OCCASION_ITEMS = [
  { label: 'Weddings', renderIcon: (cls) => <WeddingRingsIcon className={cls} /> },
  { label: 'Birthdays', renderIcon: (cls) => <Cake className={cls} strokeWidth={1.45} /> },
  { label: 'Festivals', renderIcon: (cls) => <FestiveDiyaIcon className={cls} /> },
  { label: 'Corporate', renderIcon: (cls) => <Briefcase className={cls} strokeWidth={1.45} /> },
  { label: 'Thank You', renderIcon: (cls) => <Heart className={cls} strokeWidth={1.45} /> },
];

function DaintyBowDivider() {
  return (
    <svg viewBox="0 0 42 24" fill="none" className="w-8 sm:w-9 h-auto mx-auto text-[#B55466]" aria-hidden="true">
      <path
        d="M21 12C17.5 6.5 10.5 4.5 8 8.2C5.8 11.5 11.5 15.2 18.5 13.5M21 12C24.5 6.5 31.5 4.5 34 8.2C36.2 11.5 30.5 15.2 23.5 13.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="12.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M19.5 14.5L15 21M22.5 14.5L27 21" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

function EditorialHeroBackdrop() {
  return (
    <div className="pointer-events-none select-none absolute inset-0 w-full h-full z-0 overflow-hidden" aria-hidden="true">
      <picture className="block w-full h-full">
        <source media="(max-width: 639px)" srcSet="/assets/chely/hero-editorial-mobile.webp" />
        <img
          src="/assets/chely/hero-editorial-desktop.webp"
          alt=""
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center sm:object-bottom"
        />
      </picture>
      {/* Seamless top blend into initial Navbar blush (#FAF0EC) + soft text cushion */}
      <div
        className="absolute inset-x-0 top-0 h-[48%]"
        style={{
          background:
            'linear-gradient(to bottom, #FAF0EC 0%, rgba(250,240,236,0.58) 16%, rgba(252,235,233,0.22) 66%, rgba(252,235,233,0) 100%)',
        }}
      />
    </div>
  );
}

function EditorialPortalTexture({ position }) {
  const isTop = position === 'top';
  const fadeMask = isTop
    ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 58%, rgba(0,0,0,0) 96%)'
    : 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 58%, rgba(0,0,0,0) 96%)';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isTop
            ? 'radial-gradient(ellipse 95% 85% at 50% 0%, rgba(254, 234, 230, 0.85) 0%, rgba(253, 241, 231, 0.45) 48%, rgba(255, 255, 255, 0) 88%)'
            : 'radial-gradient(ellipse 95% 85% at 50% 100%, rgba(254, 234, 230, 0.85) 0%, rgba(253, 241, 231, 0.45) 48%, rgba(255, 255, 255, 0) 88%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'repeating-linear-gradient(45deg, rgba(196, 134, 130, 0.055) 0 1px, transparent 1px 14px)',
            'repeating-linear-gradient(-45deg, rgba(196, 134, 130, 0.045) 0 1px, transparent 1px 14px)',
            'radial-gradient(circle, rgba(251, 20, 67, 0.11) 1.25px, transparent 1.25px)',
            'radial-gradient(circle, rgba(223, 185, 118, 0.18) 1.15px, transparent 1.15px)',
          ].join(', '),
          backgroundSize: 'auto, auto, 34px 34px, 34px 34px',
          backgroundPosition: '0 0, 0 0, 0 0, 17px 17px',
          WebkitMaskImage: fadeMask,
          maskImage: fadeMask,
        }}
      />

      <svg
        className={`absolute ${isTop ? '-top-14 -right-12 sm:-top-16 sm:right-6' : '-bottom-16 -left-12 sm:-bottom-20 sm:left-6'} w-48 h-48 sm:w-72 sm:h-72 opacity-65`}
        viewBox="0 0 240 240"
        fill="none"
      >
        <circle cx="120" cy="120" r="96" stroke="#DFC3B8" strokeWidth="1.5" strokeDasharray="7 7" />
        <circle cx="120" cy="120" r="66" stroke="#F6D4CE" strokeWidth="1.25" />
        <circle cx="120" cy="120" r="34" stroke="#FB1443" strokeWidth="1" strokeOpacity="0.22" strokeDasharray="3 5" />
      </svg>

      <svg
        className={`absolute inset-x-0 ${isTop ? 'top-2 sm:top-4' : 'bottom-2 sm:bottom-4'} w-full h-28 sm:h-36`}
        viewBox="0 0 1200 180"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <ellipse cx="145" cy="48" rx="6" ry="3" transform="rotate(-24 145 48)" fill="#FB1443" fillOpacity="0.22" />
        <ellipse cx="290" cy="112" rx="5" ry="2.6" transform="rotate(18 290 112)" fill="#F398AA" fillOpacity="0.34" />
        <ellipse cx="920" cy="108" rx="5.5" ry="2.8" transform="rotate(-16 920 108)" fill="#FB1443" fillOpacity="0.2" />
        <ellipse cx="1065" cy="54" rx="6" ry="3" transform="rotate(28 1065 54)" fill="#F398AA" fillOpacity="0.34" />
        <path d="M210 38L213 46L221 49L213 52L210 60L207 52L199 49L207 46Z" fill="#DFCA8F" fillOpacity="0.55" />
        <path d="M985 44L987.5 50.5L994 53L987.5 55.5L985 62L982.5 55.5L976 53L982.5 50.5Z" fill="#FB1443" fillOpacity="0.28" />
      </svg>
    </div>
  );
}

export default function HeroSection({ children }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMq);

    return () => {
      mq.removeEventListener('change', onMq);
    };
  }, []);

  const stageTriggerRef = useRef(null);
  const showcaseLayerRef = useRef(null);
  const curtainLayerRef = useRef(null);
  const stageBgLayerRef = useRef(null);
  const heroBgRef = useRef(null);
  const heroCopyRef = useRef(null);
  const occasionCardRef = useRef(null);
  const verticalSplitLeftRef = useRef(null);
  const verticalSplitRightRef = useRef(null);
  const portalColumnRef = useRef(null);
  const portalTopRef = useRef(null);
  const portalBottomRef = useRef(null);
  const topEdgeRef = useRef(null);
  const bottomEdgeRef = useRef(null);
  const cutBladeRef = useRef(null);
  const lastPortalOpenRef = useRef(false);

  useEffect(() => {
    const triggerEl = stageTriggerRef.current;
    if (!triggerEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const syncStageState = (progress, isDone) => {
      const portalOpen = progress >= 0.42;
      const splitStarted = progress >= 0.72;

      if (portalColumnRef.current) {
        portalColumnRef.current.style.pointerEvents =
          portalOpen && !splitStarted ? 'auto' : 'none';
      }
      if (curtainLayerRef.current) {
        curtainLayerRef.current.style.pointerEvents = splitStarted ? 'none' : 'auto';
        curtainLayerRef.current.style.visibility = isDone ? 'hidden' : 'visible';
      }
      if (showcaseLayerRef.current) {
        showcaseLayerRef.current.style.pointerEvents = splitStarted || isDone ? 'auto' : 'none';
      }

      if (lastPortalOpenRef.current !== portalOpen) {
        lastPortalOpenRef.current = portalOpen;
        window.dispatchEvent(new CustomEvent('abhinandan:portal', { detail: { open: portalOpen } }));
      }
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'hero-stage',
          trigger: triggerEl,
          start: 'top 76px',
          end: () => (window.innerWidth < 768 ? '+=1120' : '+=1420'),
          pin: true,
          pinSpacing: true,
          scrub: 0.15,
          anticipatePin: 1,
          refreshPriority: 10,
          invalidateOnRefresh: true,
          onUpdate: (self) => syncStageState(self.progress, self.progress >= 0.995),
          onEnterBack: (self) => syncStageState(self.progress, false),
          onLeave: () => syncStageState(1, true),
          onLeaveBack: () => syncStageState(0, false),
        },
      });

      // Phase 1 (0.00 -> 0.36): Hero scenic zoom + text & occasion card clear gracefully
      tl.to(
        heroBgRef.current,
        { scale: 1.15, duration: 0.38, ease: 'power1.out' },
        0
      )
        .to(
          heroCopyRef.current,
          { yPercent: -24, scale: 0.94, opacity: 0, duration: 0.24, ease: 'power2.inOut' },
          0.02
        )
        .to(
          occasionCardRef.current,
          { yPercent: 38, opacity: 0, duration: 0.22, ease: 'power2.inOut' },
          0.02
        );

      // Phase 2 (0.34 -> 0.56): Vertical crimson seam splits outward revealing #hero-subcontent (Handcrafted with love by KDF NUTS)
      tl.fromTo(
        [verticalSplitLeftRef.current, verticalSplitRightRef.current],
        { opacity: 0, x: 0 },
        { opacity: 1, duration: 0.04, ease: 'power1.out' },
        0.33
      )
        .fromTo(
          portalColumnRef.current,
          { clipPath: 'inset(0% 50% 0% 50%)', opacity: 1 },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.20, ease: 'power3.inOut' },
          0.35
        )
        .to(
          verticalSplitLeftRef.current,
          {
            x: () => -((curtainLayerRef.current?.offsetWidth || window.innerWidth) / 2) - 8,
            duration: 0.20,
            ease: 'power3.inOut',
          },
          0.35
        )
        .to(
          verticalSplitRightRef.current,
          {
            x: () => (curtainLayerRef.current?.offsetWidth || window.innerWidth) / 2 + 8,
            duration: 0.20,
            ease: 'power3.inOut',
          },
          0.35
        )
        .to(
          [verticalSplitLeftRef.current, verticalSplitRightRef.current],
          { opacity: 0, duration: 0.04 },
          0.54
        )
        .to(
          stageBgLayerRef.current,
          { opacity: 0, duration: 0.03 },
          0.55
        );

      // Phase 3a (0.68 -> 0.75): Glowing Horizontal Center Cut slices across 50% center line
      tl.fromTo(
        cutBladeRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.06, ease: 'power2.out' },
        0.68
      ).to(
        [topEdgeRef.current, bottomEdgeRef.current],
        { opacity: 1, duration: 0.04, ease: 'power1.out' },
        0.70
      );

      // Phase 3b (0.75 -> 1.00): Vertical Split opens straight up & down revealing Hampers underneath
      tl.to(
        cutBladeRef.current,
        { opacity: 0, duration: 0.04, ease: 'power1.out' },
        0.75
      )
        .to(
          portalTopRef.current,
          { yPercent: -104, ease: 'power2.inOut', duration: 0.25 },
          0.75
        )
        .to(
          portalBottomRef.current,
          { yPercent: 104, ease: 'power2.inOut', duration: 0.25 },
          0.75
        )
        .fromTo(
          showcaseLayerRef.current,
          { scale: 0.91, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.26 },
          0.74
        );
    }, stageTriggerRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
  }, []);

  const handleExploreHampersClick = () => {
    const heroTrigger = ScrollTrigger.getById('hero-stage');
    if (heroTrigger && window.__lenis) {
      window.__lenis.scrollTo(heroTrigger.end + 2, { duration: 1.05 });
      return;
    }
    const el = document.querySelector('#hampers');
    if (el && window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -76, duration: 1.05 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative z-10 bg-[#FAF7F2]">
      <div
        id="hero-stage-box"
        ref={stageTriggerRef}
        className={`relative w-full ${
          reducedMotion ? 'flex flex-col' : 'min-h-[calc(100svh-76px)] grid grid-cols-1'
        }`}
      >
        {/* TOP OVERLAY LAYER (z-30): New Editorial Hero -> Horizontal Center Reveal -> Vertical Cut & Split */}
        <div
          ref={curtainLayerRef}
          className={
            reducedMotion
              ? 'relative h-[calc(100svh-76px)] min-h-[480px] z-30 overflow-hidden'
              : 'col-start-1 row-start-1 relative h-[calc(100svh-76px)] min-h-[480px] z-30 overflow-hidden'
          }
        >
          {/* Phase 1 Editorial Reference Hero Stage */}
          <div
            ref={stageBgLayerRef}
            className="absolute inset-0 bg-[#FAF0EC] z-10 flex flex-col justify-between overflow-hidden"
          >
            <div
              ref={heroBgRef}
              className="absolute inset-0 w-full h-full pointer-events-none z-0 will-change-transform origin-center"
            >
              <EditorialHeroBackdrop />
            </div>

            {/* Upper Typography + CTA */}
            <div
              ref={heroCopyRef}
              className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-4 lg:pt-5 text-center will-change-transform"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-1.5"
              >
                <span className="h-[1px] w-7 sm:w-10 bg-[#C88490]/80" aria-hidden="true" />
                <span className="font-sans text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#7D414D]">
                  Make Every Moment Memorable
                </span>
                <span className="h-[1px] w-7 sm:w-10 bg-[#C88490]/80" aria-hidden="true" />
              </motion.div>

              {/* Editorial Serif + Flowing Script Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-[27px] sm:text-[32px] lg:text-[38px] xl:text-[44px] font-normal text-[#4E1829] leading-[1.08] tracking-tight mb-1.5 sm:mb-1"
              >
                Make Every Event Special
                <br />
                <span className="inline-flex items-baseline justify-center flex-wrap gap-x-2 sm:gap-x-2.5">
                  <span className="font-script text-[33px] sm:text-[38px] lg:text-[45px] xl:text-[52px] text-[#B8586B] font-semibold leading-none tracking-normal">
                    With
                  </span>
                  <span>Custom Gift Hampers</span>
                </span>
              </motion.h1>

              {/* Minimalist Line-Art Bow Divider */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className="my-1.5 sm:my-1"
              >
                <DaintyBowDivider />
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="font-sans text-[12px] sm:text-[13px] lg:text-[13.5px] text-[#5C3A42] font-medium leading-relaxed max-w-md sm:max-w-2xl mx-auto mb-3.5 sm:mb-2.5"
              >
                Thoughtfully curated hampers for weddings, birthdays, festivals &amp; corporate gifting.
                <br className="sm:hidden" /> Delivered with love, across India.
              </motion.p>

              {/* Pill CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mb-2 sm:mb-1"
              >
                <button
                  type="button"
                  onClick={handleExploreHampersClick}
                  data-cursor="EXPLORE"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-2.5 sm:py-2 rounded-full bg-[#A8324B] hover:bg-[#8E243B] text-white font-sans font-bold text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] shadow-[0_10px_24px_rgba(168,50,75,0.28)] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Explore Hampers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            </div>

            {/* Breathing Window Keeping Center Hampers Unobstructed Without Overflowing Desktop Laptop Heights */}
            <div className="flex-1 min-h-[120px] sm:min-h-[85px] lg:min-h-[110px]" aria-hidden="true" />

            {/* Bottom Frosted Card: Perfect For Every Occasion (lifted slightly to clear AnnouncementBar offset at scrollY=0) */}
            <div ref={occasionCardRef} className="relative z-20 pb-11 sm:pb-11 px-3 sm:px-6 will-change-transform">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-3xl lg:max-w-4xl mx-auto rounded-2xl sm:rounded-full bg-white/85 backdrop-blur-md border border-[#EDD0D2]/90 shadow-[0_14px_38px_rgba(92,32,48,0.1)] px-1.5 sm:px-7 py-3 sm:py-2.5"
              >
                <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2.5 sm:mb-1.5">
                  <span className="text-[#C88490] text-[9px] sm:text-[10px]" aria-hidden="true">✦</span>
                  <span className="h-[1px] w-6 sm:w-12 bg-[#D9A7B0]/80" aria-hidden="true" />
                  <h2 className="font-serif text-[13px] sm:text-[14px] lg:text-[15px] font-normal text-[#4E1829] tracking-tight">
                    Perfect For Every Occasion
                  </h2>
                  <span className="h-[1px] w-6 sm:w-12 bg-[#D9A7B0]/80" aria-hidden="true" />
                  <span className="text-[#C88490] text-[9px] sm:text-[10px]" aria-hidden="true">✦</span>
                </div>

                <div className="grid grid-cols-5 divide-x divide-[#EDD2D5]">
                  {OCCASION_ITEMS.map(({ label, renderIcon }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={handleExploreHampersClick}
                      className="group px-1 sm:px-3 py-0.5 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-center transition-colors"
                    >
                      <span className="text-[#A8324B] group-hover:scale-110 transition-transform duration-200 shrink-0">
                        {renderIcon('w-5 h-5 sm:w-[18px] sm:h-[18px]')}
                      </span>
                      <span className="font-sans text-[9.5px] sm:text-xs font-semibold text-[#5C3A42] group-hover:text-[#A8324B] transition-colors whitespace-nowrap">
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Twin Vertical Rose-Berry Hairline Seams parting left & right smoothly */}
          <div
            ref={verticalSplitLeftRef}
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 -ml-[2px] w-[2px] z-50 opacity-0 will-change-transform"
            style={{
              background: 'linear-gradient(180deg, rgba(168,50,75,0.28) 0%, #A8324B 28%, #C97A8B 50%, #A8324B 72%, rgba(168,50,75,0.28) 100%)',
              boxShadow: '-2px 0 10px rgba(168,50,75,0.22)',
            }}
            aria-hidden="true"
          />
          <div
            ref={verticalSplitRightRef}
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[2px] z-50 opacity-0 will-change-transform"
            style={{
              background: 'linear-gradient(180deg, rgba(168,50,75,0.28) 0%, #A8324B 28%, #C97A8B 50%, #A8324B 72%, rgba(168,50,75,0.28) 100%)',
              boxShadow: '2px 0 10px rgba(168,50,75,0.22)',
            }}
            aria-hidden="true"
          />

          {/* Pure Seamless Solid White Surface Before Cut -> Vertical Split Shutters on Scroll */}
          <div
            ref={portalColumnRef}
            id="hero-subcontent"
            className="absolute inset-0 z-40 opacity-0 pointer-events-none overflow-hidden"
            style={{ clipPath: 'inset(0% 50% 0% 50%)' }}
          >
            {/* TOP HALF — Textured Blush Cardstock & Enlarged Display Heading */}
            <div
              ref={portalTopRef}
              className="absolute top-0 inset-x-0 h-1/2 bg-white flex flex-col justify-end pb-5 sm:pb-7 lg:pb-8 px-5 sm:px-6 lg:px-8 will-change-transform overflow-hidden"
            >
              <EditorialPortalTexture position="top" />
              <div className="relative z-10 max-w-4xl w-full mx-auto text-center">
                <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[58px] font-normal text-[#351C4E] leading-[1.12] tracking-tight">
                  Handcrafted with <span className="text-[#FB1443]">love</span>
                  <br className="sm:hidden" />{' '}
                  <span className="relative inline-block">
                    by KDF NUTS
                    <img
                      src="/assets/chely/title-shape.webp"
                      alt=""
                      aria-hidden="true"
                      className="absolute -top-2.5 -right-5 sm:-top-4 sm:-right-8 w-6 sm:w-9 pointer-events-none select-none"
                    />
                  </span>
                </h2>
              </div>
              <div
                ref={topEdgeRef}
                className="pointer-events-none absolute bottom-0 inset-x-0 h-[1px] bg-[#A8324B]/25 shadow-[0_8px_22px_rgba(78,24,41,0.12)] opacity-0"
                aria-hidden="true"
              />
            </div>

            {/* BOTTOM HALF — Seamlessly joined white surface splitting downward on scroll */}
            <div
              ref={portalBottomRef}
              className="absolute bottom-0 inset-x-0 h-1/2 bg-white flex flex-col justify-start pt-5 sm:pt-7 lg:pt-8 px-5 sm:px-6 lg:px-8 will-change-transform overflow-hidden"
            >
              <EditorialPortalTexture position="bottom" />
              <div
                ref={bottomEdgeRef}
                className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-[#A8324B]/25 shadow-[0_-8px_22px_rgba(78,24,41,0.12)] opacity-0"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-2xl w-full mx-auto text-center space-y-3 sm:space-y-4 font-sans">
                <p className="text-[#351C4E] text-[18px] sm:text-[22px] lg:text-[26px] font-bold leading-snug tracking-tight">
                  Every hamper is made with love and customized just for you
                </p>

                <p className="text-[#5A3F74] text-[14px] sm:text-[16px] lg:text-[17px] max-w-xl mx-auto leading-relaxed font-medium">
                  At Abhinandan Gifting, you can customize your gift hamper however you like. Choose from fresh California almonds, cashews, sweets, decorative baskets, and custom gift boxes. Perfect for family, friends, and corporate gifting.
                </p>

                <div className="pt-1.5 text-[#A8324B]/55 text-[11px] tracking-[0.45em] select-none" aria-hidden="true">
                  ✦ • ✦
                </div>
              </div>
            </div>

            {/* CENTER HORIZONTAL CUT BLADE — Slender rose-berry hairline before vertical split */}
            <div
              ref={cutBladeRef}
              className="pointer-events-none absolute top-1/2 inset-x-0 -translate-y-1/2 z-50 flex items-center justify-center opacity-0 origin-center will-change-transform"
              aria-hidden="true"
            >
              <div className="w-full h-[1.5px] bg-gradient-to-r from-[#EDD0D2] via-[#A8324B] to-[#EDD0D2] shadow-[0_0_10px_rgba(168,50,75,0.35)]" />
              <span className="absolute w-2.5 h-2.5 rotate-45 bg-[#A8324B] border border-white shadow-[0_0_8px_rgba(168,50,75,0.45)]" />
            </div>
          </div>
        </div>

        {/* UNDERLAY LAYER (z-10): Next section revealed directly underneath the split shutters */}
        <div
          ref={showcaseLayerRef}
          className={
            reducedMotion
              ? 'relative z-10 bg-[#FAF7F2]'
              : 'col-start-1 row-start-1 relative z-10 bg-[#FAF7F2] will-change-transform'
          }
        >
          {children}
        </div>
      </div>
      </section>
  );
}
// === [OPTION B] ACTIVE EDITORIAL HERO BANNER END ===


// === [OPTION A] OLD ANIMATED RIBBON HERO BANNER START (Comment OPTION B above & uncomment below to restore) ===
// import React, { useState, useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { motion } from 'framer-motion';
// import InteractiveRibbon from './InteractiveRibbon';
//
// gsap.registerPlugin(ScrollTrigger);
//
// function PortalPaperTexture({ position }) {
//   const isTop = position === 'top';
//   const fadeMask = isTop
//     ? 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 58%, rgba(0,0,0,0) 96%)'
//     : 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 58%, rgba(0,0,0,0) 96%)';
//
//   return (
//     <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
//       {/* Warm luxury blush vignette echoing hero background */}
//       <div
//         className="absolute inset-0"
//         style={{
//           backgroundImage: isTop
//             ? 'radial-gradient(ellipse 95% 85% at 50% 0%, rgba(254, 234, 230, 0.85) 0%, rgba(253, 241, 231, 0.45) 48%, rgba(255, 255, 255, 0) 88%)'
//             : 'radial-gradient(ellipse 95% 85% at 50% 100%, rgba(254, 234, 230, 0.85) 0%, rgba(253, 241, 231, 0.45) 48%, rgba(255, 255, 255, 0) 88%)',
//         }}
//       />
//
//       {/* Tactile fine cotton crosshatch weave & rose-gold micro-polka cardstock texture */}
//       <div
//         className="absolute inset-0"
//         style={{
//           backgroundImage: [
//             'repeating-linear-gradient(45deg, rgba(196, 134, 130, 0.055) 0 1px, transparent 1px 14px)',
//             'repeating-linear-gradient(-45deg, rgba(196, 134, 130, 0.045) 0 1px, transparent 1px 14px)',
//             'radial-gradient(circle, rgba(251, 20, 67, 0.11) 1.25px, transparent 1.25px)',
//             'radial-gradient(circle, rgba(223, 185, 118, 0.18) 1.15px, transparent 1.15px)',
//           ].join(', '),
//           backgroundSize: 'auto, auto, 34px 34px, 34px 34px',
//           backgroundPosition: '0 0, 0 0, 0 0, 17px 17px',
//           WebkitMaskImage: fadeMask,
//           maskImage: fadeMask,
//         }}
//       />
//
//       {/* Subtle architectural concentric ring & scattered petal motifs in outer margins */}
//       <svg
//         className={`absolute ${isTop ? '-top-14 -right-12 sm:-top-16 sm:right-6' : '-bottom-16 -left-12 sm:-bottom-20 sm:left-6'} w-48 h-48 sm:w-72 sm:h-72 opacity-65`}
//         viewBox="0 0 240 240"
//         fill="none"
//       >
//         <circle cx="120" cy="120" r="96" stroke="#DFC3B8" strokeWidth="1.5" strokeDasharray="7 7" />
//         <circle cx="120" cy="120" r="66" stroke="#F6D4CE" strokeWidth="1.25" />
//         <circle cx="120" cy="120" r="34" stroke="#FB1443" strokeWidth="1" strokeOpacity="0.22" strokeDasharray="3 5" />
//       </svg>
//
//       <svg
//         className={`absolute inset-x-0 ${isTop ? 'top-2 sm:top-4' : 'bottom-2 sm:bottom-4'} w-full h-28 sm:h-36`}
//         viewBox="0 0 1200 180"
//         preserveAspectRatio="xMidYMid slice"
//         fill="none"
//       >
//         <ellipse cx="145" cy="48" rx="6" ry="3" transform="rotate(-24 145 48)" fill="#FB1443" fillOpacity="0.22" />
//         <ellipse cx="290" cy="112" rx="5" ry="2.6" transform="rotate(18 290 112)" fill="#F398AA" fillOpacity="0.34" />
//         <ellipse cx="920" cy="108" rx="5.5" ry="2.8" transform="rotate(-16 920 108)" fill="#FB1443" fillOpacity="0.2" />
//         <ellipse cx="1065" cy="54" rx="6" ry="3" transform="rotate(28 1065 54)" fill="#F398AA" fillOpacity="0.34" />
//         <path d="M210 38L213 46L221 49L213 52L210 60L207 52L199 49L207 46Z" fill="#DFCA8F" fillOpacity="0.55" />
//         <path d="M985 44L987.5 50.5L994 53L987.5 55.5L985 62L982.5 55.5L976 53L982.5 50.5Z" fill="#FB1443" fillOpacity="0.28" />
//       </svg>
//     </div>
//   );
// }
//
// export default function HeroSection({ children }) {
//   const [reducedMotion, setReducedMotion] = useState(false);
//
//   useEffect(() => {
//     const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
//     setReducedMotion(mq.matches);
//     const onMq = (e) => setReducedMotion(e.matches);
//     mq.addEventListener('change', onMq);
//
//     return () => {
//       mq.removeEventListener('change', onMq);
//     };
//   }, []);
//
//   const stageTriggerRef = useRef(null);
//   const showcaseLayerRef = useRef(null);
//   const curtainLayerRef = useRef(null);
//   const stageBgLayerRef = useRef(null);
//   const heroBgRef = useRef(null);
//   const heroCopyRef = useRef(null);
//   const ribbonWrapperRef = useRef(null);
//   const ribbonInnerRef = useRef(null);
//   const ribbonPartsRef = useRef(null);
//   const verticalSplitLeftRef = useRef(null);
//   const verticalSplitRightRef = useRef(null);
//   const portalColumnRef = useRef(null);
//   const portalTopRef = useRef(null);
//   const portalBottomRef = useRef(null);
//   const topEdgeRef = useRef(null);
//   const bottomEdgeRef = useRef(null);
//   const cutBladeRef = useRef(null);
//   const lastPortalOpenRef = useRef(false);
//
//   useEffect(() => {
//     const triggerEl = stageTriggerRef.current;
//     if (!triggerEl) return;
//
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
//
//     const syncStageState = (progress, isDone) => {
//       const portalOpen = progress >= 0.56;
//       const splitStarted = progress >= 0.74;
//
//       if (portalColumnRef.current) {
//         portalColumnRef.current.style.pointerEvents =
//           portalOpen && !splitStarted ? 'auto' : 'none';
//       }
//       if (curtainLayerRef.current) {
//         curtainLayerRef.current.style.pointerEvents = splitStarted ? 'none' : 'auto';
//         curtainLayerRef.current.style.visibility = isDone ? 'hidden' : 'visible';
//       }
//       if (showcaseLayerRef.current) {
//         showcaseLayerRef.current.style.pointerEvents = splitStarted || isDone ? 'auto' : 'none';
//       }
//
//       if (lastPortalOpenRef.current !== portalOpen) {
//         lastPortalOpenRef.current = portalOpen;
//         window.dispatchEvent(new CustomEvent('abhinandan:portal', { detail: { open: portalOpen } }));
//       }
//     };
//
//     const ctx = gsap.context(() => {
//       const parts = ribbonPartsRef.current || {};
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           id: 'hero-stage',
//           trigger: triggerEl,
//           start: 'top 76px',
//           end: () => (window.innerWidth < 768 ? '+=1320' : '+=1620'),
//           pin: true,
//           pinSpacing: true,
//           scrub: 0.15,
//           anticipatePin: 1,
//           refreshPriority: 10,
//           invalidateOnRefresh: true,
//           onUpdate: (self) => syncStageState(self.progress, self.progress >= 0.995),
//           onEnterBack: (self) => syncStageState(self.progress, false),
//           onLeave: () => syncStageState(1, true),
//           onLeaveBack: () => syncStageState(0, false),
//         },
//       });
//
//       // Phase 1 & 2 (0.00 -> 0.44): Full-width horizontal Rassi + Bow glide to center, ZOOM together, and Bow UNTIES cleanly
//       tl.to(
//         heroBgRef.current,
//         { scale: 1.2, duration: 0.38, ease: 'power1.out' },
//         0
//       )
//         .to(
//           heroCopyRef.current,
//           { yPercent: -48, scale: 0.9, opacity: 0, duration: 0.18, ease: 'power2.inOut' },
//           0
//         )
//         .to(
//           ribbonWrapperRef.current,
//           { top: '50%', duration: 0.22, ease: 'power2.out' },
//           0
//         )
//         .to(
//           ribbonInnerRef.current,
//           {
//             scale: () => (window.innerWidth < 768 ? 1.25 : 1.4),
//             duration: 0.2,
//             ease: 'power2.out',
//           },
//           0
//         )
//         .to(
//           ribbonInnerRef.current,
//           {
//             scale: () => (window.innerWidth < 768 ? 2.35 : 3.0),
//             duration: 0.24,
//             ease: 'power2.inOut',
//           },
//           0.2
//         )
//         .to(
//           ribbonWrapperRef.current,
//           { pointerEvents: 'none', duration: 0.01 },
//           0.18
//         );
//
//       // Untie & open bow loops/tails cleanly outward into the zoomed horizontal ribbon strap ("khul raha ho")
//       if (parts.leftLoop && parts.rightLoop) {
//         tl.to(
//           parts.leftLoop,
//           { x: -75, y: -10, scaleX: 1.48, scaleY: 0.46, rotate: -22, duration: 0.32, ease: 'power2.inOut' },
//           0.04
//         )
//           .to(
//             parts.rightLoop,
//             { x: 75, y: -10, scaleX: 1.48, scaleY: 0.46, rotate: 22, duration: 0.32, ease: 'power2.inOut' },
//             0.04
//           )
//           .to(
//             [parts.leftLoop, parts.rightLoop],
//             { opacity: 0, duration: 0.14, ease: 'power1.in' },
//             0.28
//           );
//       }
//       if (parts.leftTail && parts.rightTail) {
//         tl.to(
//           parts.leftTail,
//           { x: -65, rotate: 42, scaleY: 1.15, opacity: 0, duration: 0.34, ease: 'power2.inOut' },
//           0.04
//         ).to(
//           parts.rightTail,
//           { x: 65, rotate: -42, scaleY: 1.15, opacity: 0, duration: 0.34, ease: 'power2.inOut' },
//           0.04
//         );
//       }
//       if (parts.knot) {
//         tl.to(
//           parts.knot,
//           { scaleX: 1.75, scaleY: 0.48, opacity: 0.15, duration: 0.34, ease: 'power2.inOut' },
//           0.08
//         );
//       }
//
//       // Phase 3 (0.40 -> 0.56): Zoomed horizontal Rassi rotates cleanly VERTICAL (90deg) down 50% center
//       tl.to(
//         ribbonInnerRef.current,
//         {
//           rotation: 90,
//           scale: () => (window.innerWidth < 768 ? 2.5 : 3.2),
//           duration: 0.16,
//           ease: 'power2.inOut',
//         },
//         0.40
//       );
//       if (parts.knot) {
//         tl.to(
//           parts.knot,
//           { opacity: 0, duration: 0.08, ease: 'power1.out' },
//           0.42
//         );
//       }
//       if (parts.strap) {
//         tl.to(
//           parts.strap,
//           { scaleY: 0.34, duration: 0.16, ease: 'power2.out' },
//           0.40
//         );
//       }
//
//       // Phase 4 (0.54 -> 0.72): Vertical Ribbon unzips horizontally from dead center -> #hero-subcontent opens left & right!
//       tl.fromTo(
//         [verticalSplitLeftRef.current, verticalSplitRightRef.current],
//         { opacity: 0, x: 0 },
//         { opacity: 1, duration: 0.04, ease: 'power1.out' },
//         0.52
//       )
//         .to(
//           ribbonInnerRef.current,
//           { opacity: 0, duration: 0.05, ease: 'power1.out' },
//           0.55
//         )
//         .fromTo(
//           portalColumnRef.current,
//           { clipPath: 'inset(0% 50% 0% 50%)', opacity: 1 },
//           { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.18, ease: 'power3.inOut' },
//           0.54
//         )
//         .to(
//           verticalSplitLeftRef.current,
//           {
//             x: () => -((curtainLayerRef.current?.offsetWidth || window.innerWidth) / 2) - 8,
//             duration: 0.18,
//             ease: 'power3.inOut',
//           },
//           0.54
//         )
//         .to(
//           verticalSplitRightRef.current,
//           {
//             x: () => (curtainLayerRef.current?.offsetWidth || window.innerWidth) / 2 + 8,
//             duration: 0.18,
//             ease: 'power3.inOut',
//           },
//           0.54
//         )
//         .to(
//           [verticalSplitLeftRef.current, verticalSplitRightRef.current],
//           { opacity: 0, duration: 0.04 },
//           0.71
//         )
//         .to(
//           stageBgLayerRef.current,
//           { opacity: 0, duration: 0.03 },
//           0.72
//         );
//
//       // Phase 5a (0.72 -> 0.77): Glowing Horizontal Center Cut slices across exact 50%
//       tl.fromTo(
//         cutBladeRef.current,
//         { scaleX: 0, opacity: 0 },
//         { scaleX: 1, opacity: 1, duration: 0.05, ease: 'power2.out' },
//         0.72
//       ).to(
//         [topEdgeRef.current, bottomEdgeRef.current],
//         { opacity: 1, duration: 0.04, ease: 'power1.out' },
//         0.74
//       );
//
//       // Phase 5b (0.77 -> 1.00): Vertical Split opens straight up & down revealing Hampers underneath
//       tl.to(
//         cutBladeRef.current,
//         { opacity: 0, duration: 0.04, ease: 'power1.out' },
//         0.77
//       )
//         .to(
//           portalTopRef.current,
//           { yPercent: -104, ease: 'power2.inOut', duration: 0.23 },
//           0.77
//         )
//         .to(
//           portalBottomRef.current,
//           { yPercent: 104, ease: 'power2.inOut', duration: 0.23 },
//           0.77
//         )
//         .fromTo(
//           showcaseLayerRef.current,
//           { scale: 0.91, opacity: 0 },
//           { scale: 1, opacity: 1, ease: 'power2.out', duration: 0.24 },
//           0.75
//         );
//     }, stageTriggerRef);
//
//     const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
//
//     return () => {
//       cancelAnimationFrame(rafId);
//       ctx.revert();
//       requestAnimationFrame(() => ScrollTrigger.refresh());
//     };
//   }, []);
//
//   return (
//     <section id="hero" className="relative z-10 bg-[#FAF7F2]">
//       <div
//         id="hero-stage-box"
//         ref={stageTriggerRef}
//         className={`relative w-full ${
//           reducedMotion ? 'flex flex-col' : 'min-h-[calc(100vh-76px)] grid grid-cols-1'
//         }`}
//       >
//         {/* TOP OVERLAY LAYER (z-30): Hero -> Seamless White Portal -> Horizontal Cut -> Vertical Split */}
//         <div
//           ref={curtainLayerRef}
//           className={
//             reducedMotion
//               ? 'relative h-[calc(100vh-76px)] min-h-[540px] z-30 overflow-hidden'
//               : 'col-start-1 row-start-1 relative h-[calc(100vh-76px)] min-h-[540px] z-30 overflow-hidden'
//           }
//         >
//           {/* Phases 1–3 Opaque Luxury Blush Stage Backdrop */}
//           <div ref={stageBgLayerRef} className="absolute inset-0 bg-[#FEEAE6] z-10">
//             <div className="relative w-full h-full flex flex-col justify-start items-center overflow-hidden pt-[clamp(56px,14vh,148px)] sm:pt-[clamp(32px,7vh,68px)]">
//               <div
//                 ref={heroBgRef}
//                 className="absolute inset-0 w-full h-full pointer-events-none z-0 will-change-transform origin-center"
//               >
//                 <motion.div
//                   initial={{ scale: 1.06, opacity: 0.85 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//                   className="w-full h-full"
//                 >
//                   <picture className="block w-full h-full">
//                     <source media="(max-width: 639px)" srcSet="/assets/chely/hero-bg-mobile.png" />
//                     <img
//                       src="/assets/chely/hero-bg-4.png"
//                       alt=""
//                       aria-hidden="true"
//                       decoding="async"
//                       fetchPriority="high"
//                       className="w-full h-full object-cover object-bottom select-none pointer-events-none"
//                     />
//                   </picture>
//                 </motion.div>
//               </div>
//
//               <div
//                 ref={heroCopyRef}
//                 className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10"
//               >
//                 <h1 className="font-serif text-[27px] sm:text-3xl md:text-4xl lg:text-[46px] font-normal text-[#351C4E] leading-[1.16] tracking-tight mb-2.5">
//                   <motion.span
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//                     className="inline-block will-change-transform"
//                   >
//                     Make Every Event{' '}
//                     <span className="relative inline-block text-[#351C4E]">
//                       Special
//                       <motion.img
//                         src="/assets/chely/title-shape.webp"
//                         alt="sparkle"
//                         initial={{ scale: 0, rotate: -24, opacity: 0 }}
//                         animate={{ scale: 1, rotate: 0, opacity: 1 }}
//                         transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.25 }}
//                         className="absolute -top-3.5 -right-6 sm:-top-5 sm:-right-9 w-7 sm:w-10 pointer-events-none select-none"
//                       />
//                     </span>
//                   </motion.span>{' '}
//                   <br className="hidden sm:inline" />
//                   <motion.span
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//                     className="inline-block will-change-transform"
//                   >
//                     With Custom Gift Hampers
//                   </motion.span>
//                 </h1>
//
//                 <motion.p
//                   initial={{ opacity: 0, y: 16 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
//                   className="text-[#5A3F74] text-xs sm:text-sm lg:text-[14px] max-w-lg mx-auto leading-relaxed font-sans font-medium"
//                 >
//                   Welcome to Abhinandan Gifting by KDF NUTS. We create custom gift hampers for weddings, birthdays, festivals, and corporate gifting. Delivered all across India.
//                 </motion.p>
//               </div>
//             </div>
//
//             <div
//               ref={ribbonWrapperRef}
//               className="absolute top-[54%] sm:top-[71%] lg:top-[70%] inset-x-0 -translate-y-1/2 w-full h-52 sm:h-48 md:h-52 lg:h-[220px] xl:h-[245px] z-30 pointer-events-auto"
//             >
//               <div ref={ribbonInnerRef} className="w-full h-full flex items-center justify-center will-change-transform origin-center">
//                 <motion.div
//                   initial={{ opacity: 0, y: 24, scale: 0.9 }}
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   transition={{ type: 'spring', stiffness: 180, damping: 18, delay: 0.12 }}
//                   className="w-full h-full flex items-center justify-center"
//                 >
//                   <InteractiveRibbon ref={ribbonPartsRef} />
//                 </motion.div>
//               </div>
//             </div>
//           </div>
//
//           {/* PHASE 4 Twin Vertical Crimson Ribbon Seam Halves parting left & right horizontally */}
//           <div
//             ref={verticalSplitLeftRef}
//             className="pointer-events-none absolute top-0 bottom-0 left-1/2 -ml-3 sm:-ml-3.5 w-3 sm:w-3.5 z-50 opacity-0 border-l border-[#FFE885]/70 will-change-transform"
//             style={{
//               background: 'linear-gradient(90deg, #9C0626 0%, #FB1443 55%, #FF829E 100%)',
//               boxShadow: '-8px 0 22px rgba(251,20,67,0.42)',
//             }}
//             aria-hidden="true"
//           />
//           <div
//             ref={verticalSplitRightRef}
//             className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-3 sm:w-3.5 z-50 opacity-0 border-r border-[#FFE885]/70 will-change-transform"
//             style={{
//               background: 'linear-gradient(90deg, #FF829E 0%, #FB1443 45%, #9C0626 100%)',
//               boxShadow: '8px 0 22px rgba(251,20,67,0.42)',
//             }}
//             aria-hidden="true"
//           />
//
//           {/* PHASE 4 & 5: Pure Seamless Solid White Surface Before Cut -> Vertical Split Shutters on Scroll */}
//           <div
//             ref={portalColumnRef}
//             id="hero-subcontent"
//             className="absolute inset-0 z-40 opacity-0 pointer-events-none overflow-hidden"
//             style={{ clipPath: 'inset(0% 50% 0% 50%)' }}
//           >
//             {/* TOP HALF — Pure flat #FFFFFF seam cleanly textured at upper outer margins */}
//             <div
//               ref={portalTopRef}
//               className="absolute top-0 inset-x-0 h-1/2 bg-white flex flex-col justify-end pb-5 sm:pb-7 lg:pb-8 px-5 sm:px-6 lg:px-8 will-change-transform overflow-hidden"
//             >
//               <PortalPaperTexture position="top" />
//               <div className="relative z-10 max-w-4xl w-full mx-auto text-center">
//                 <h2 className="font-serif text-[34px] sm:text-[46px] lg:text-[58px] font-normal text-[#351C4E] leading-[1.12] tracking-tight">
//                   Handcrafted with <span className="text-[#FB1443]">love</span>
//                   <br className="sm:hidden" />{' '}
//                   <span className="relative inline-block">
//                     by KDF NUTS
//                     <img
//                       src="/assets/chely/title-shape.webp"
//                       alt=""
//                       aria-hidden="true"
//                       className="absolute -top-2.5 -right-5 sm:-top-4 sm:-right-8 w-6 sm:w-9 pointer-events-none select-none"
//                     />
//                   </span>
//                 </h2>
//               </div>
//               <div
//                 ref={topEdgeRef}
//                 className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-[#FB1443]/30 shadow-[0_10px_28px_rgba(53,28,78,0.16)] opacity-0"
//                 aria-hidden="true"
//               />
//             </div>
//
//             {/* BOTTOM HALF — Pure flat #FFFFFF seam cleanly textured toward bottom */}
//             <div
//               ref={portalBottomRef}
//               className="absolute bottom-0 inset-x-0 h-1/2 bg-white flex flex-col justify-start pt-5 sm:pt-7 lg:pt-8 px-5 sm:px-6 lg:px-8 will-change-transform overflow-hidden"
//             >
//               <PortalPaperTexture position="bottom" />
//               <div
//                 ref={bottomEdgeRef}
//                 className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-[#FB1443]/30 shadow-[0_-10px_28px_rgba(53,28,78,0.16)] opacity-0"
//                 aria-hidden="true"
//               />
//
//               <div className="relative z-10 max-w-2xl w-full mx-auto text-center space-y-3 sm:space-y-4 font-sans">
//                 <p className="text-[#351C4E] text-[18px] sm:text-[22px] lg:text-[26px] font-bold leading-snug tracking-tight">
//                   Every hamper is made with love and customized just for you
//                 </p>
//
//                 <p className="text-[#5A3F74] text-[14px] sm:text-[16px] lg:text-[17px] max-w-xl mx-auto leading-relaxed font-medium">
//                   At Abhinandan Gifting, you can customize your gift hamper however you like. Choose from fresh California almonds, cashews, sweets, decorative baskets, and custom gift boxes. Perfect for family, friends, and corporate gifting.
//                 </p>
//
//                 <div className="pt-1.5 text-[#FB1443]/60 text-[11px] tracking-[0.45em] select-none" aria-hidden="true">
//                   ✦ • ✦
//                 </div>
//               </div>
//             </div>
//
//             {/* CENTER HORIZONTAL CUT BLADE — Only appears as you scroll past Hero Subcontent */}
//             <div
//               ref={cutBladeRef}
//               className="pointer-events-none absolute top-1/2 inset-x-0 -translate-y-1/2 z-50 flex items-center justify-center opacity-0 origin-center will-change-transform"
//               aria-hidden="true"
//             >
//               <div className="w-full h-[3px] bg-gradient-to-r from-[#FFA6B6] via-[#FB1443] to-[#FFA6B6] shadow-[0_0_18px_rgba(251,20,67,0.65)]" />
//               <span className="absolute w-3.5 h-3.5 rotate-45 bg-[#FB1443] border-2 border-white shadow-[0_0_14px_rgba(251,20,67,0.8)]" />
//             </div>
//           </div>
//         </div>
//
//         {/* UNDERLAY LAYER (z-10): Next section rendered cleanly right underneath the split shutters */}
//         <div
//           ref={showcaseLayerRef}
//           className={
//             reducedMotion
//               ? 'relative z-10 bg-[#FAF7F2]'
//               : 'col-start-1 row-start-1 relative z-10 bg-[#FAF7F2] will-change-transform'
//           }
//         >
//           {children}
//         </div>
//       </div>
//     </section>
//   );
// }
// === [OPTION A] OLD ANIMATED RIBBON HERO BANNER END ===
