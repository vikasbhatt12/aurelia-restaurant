"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, MOTION_OK, EASE_EDITORIAL, EASE_MASK } from "@/lib/motion";
import { handleAnchor } from "@/lib/lenis";
import { HERO_PHOTO } from "@/data/photography";
import Photo from "./Photo";
import MagneticButton from "./MagneticButton";

interface HeroProps {
  onOpenReservation: (note?: string) => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Starts as the preloader curtain lifts.
      const intro = gsap.timeline({ delay: 1.05 });
      intro
        .fromTo(
          "[data-hero-mask]",
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: EASE_MASK },
          0
        )
        .fromTo(
          "[data-hero-img]",
          { scale: 1.3 },
          { scale: 1.04, duration: 2.8, ease: EASE_EDITORIAL },
          0
        )
        .from(
          "[data-hero-bar]",
          { autoAlpha: 0, y: 12, duration: 0.9, ease: EASE_EDITORIAL },
          0.9
        )
        .from(
          "[data-hero-line]",
          { yPercent: 118, duration: 1.4, ease: EASE_EDITORIAL, stagger: 0.16 },
          1.0
        )
        .from(
          "[data-hero-fade]",
          { autoAlpha: 0, y: 22, duration: 1.1, ease: EASE_EDITORIAL, stagger: 0.12 },
          1.5
        );

      gsap.to("[data-hero-parallax]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-content]", {
        opacity: 0.1,
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "70% top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#161513] text-[#F4F0E8]"
    >
      <div
        data-hero-parallax
        className="absolute inset-x-0 -top-[10%] h-[120%] z-0"
      >
        <div data-hero-mask className="absolute inset-0 overflow-hidden">
          <div data-hero-img className="absolute inset-0">
            <Photo
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fill
              priority
              sizes="100vw"
              quality={80}
              className="object-cover"
              style={{ objectPosition: HERO_PHOTO.position }}
            />
          </div>
        </div>
      </div>

      {/* Readability scrims: darken the text side and the info strip only. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#161513] via-[#161513]/75 to-[#161513]/10 lg:via-[#161513]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[52%] z-[1] bg-gradient-to-t from-[#161513] via-[#161513]/80 to-transparent"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-28 md:pt-32">
        <div
          data-hero-bar
          className="flex items-center justify-between border-t border-[#F4F0E8]/20 pt-4 text-[10px] uppercase tracking-[0.3em] text-[#F4F0E8]/75"
        >
          <span>Two Michelin Stars · New York</span>
          <span className="hidden sm:inline">White-Oak Hearth &amp; Cellar</span>
          <span>Est. MMXXI</span>
        </div>
      </div>

      <div
        data-hero-content
        className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-12 md:pb-16 pt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <h1 className="lg:col-span-8 font-serif font-light">
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span
                data-hero-line
                className="block uppercase tracking-[-0.035em] leading-[0.9] text-[clamp(3.8rem,10.5vw,9.5rem)] text-[#F4F0E8]"
              >
                Fire &amp;
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <span
                data-hero-line
                className="block italic tracking-[-0.03em] leading-[0.96] text-[clamp(3.8rem,10.5vw,9.5rem)] text-[#C6AC7C]"
              >
                Restraint
              </span>
            </span>
          </h1>

          <div
            data-hero-fade
            className="lg:col-span-4 lg:pb-3 space-y-7 border-l border-[#F4F0E8]/20 pl-6 md:pl-8"
          >
            <p className="text-[15px] text-[#F4F0E8]/90 leading-relaxed font-light max-w-sm">
              An intimate 36-seat dining room in SoHo where 45-day dry-aged cuts,
              cold-water harvests and rare Old World vintages meet live white-oak
              embers.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <MagneticButton strength={0.2}>
                <button
                  type="button"
                  onClick={() => onOpenReservation()}
                  data-cursor="BOOK"
                  className="group relative overflow-hidden inline-flex items-center gap-3 px-7 py-3.5 bg-[#F4F0E8] text-[#161513] text-[11px] uppercase tracking-[0.24em] font-medium cursor-pointer"
                >
                  <span className="absolute inset-0 bg-[#B59A6B] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                  <span className="relative z-10">Reserve an Evening</span>
                  <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </MagneticButton>

              <a
                href="#menu"
                onClick={(e) => handleAnchor(e, "#menu")}
                className="text-[11px] uppercase tracking-[0.24em] text-[#F4F0E8]/85 hover:text-[#C6AC7C] border-b border-[#F4F0E8]/35 hover:border-[#C6AC7C] pb-1 transition-colors"
              >
                Tasting Menu
              </a>
            </div>
          </div>
        </div>

        <div
          data-hero-fade
          className="mt-12 pt-5 border-t border-[#F4F0E8]/15 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-[#F4F0E8]/60"
        >
          <span>142 Mercer Street · SoHo, New York</span>
          <span>Tue – Sun · 17:30 – 23:00</span>
          <a
            href="#philosophy"
            onClick={(e) => handleAnchor(e, "#philosophy")}
            className="text-[#C6AC7C] hover:text-[#F4F0E8] transition-colors"
          >
            Scroll to Explore ↓
          </a>
        </div>
      </div>
    </section>
  );
}
