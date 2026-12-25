"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, EASE_MASK } from "@/lib/motion";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
  cursor?: string;
}

/**
 * Masked image reveal (clip-path wipe + settling scale) with an optional
 * subtle parallax drift. Content is fully visible when reduced motion is on.
 */
export default function ImageReveal({
  children,
  className = "",
  parallax = true,
  cursor,
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        wrap,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          ease: EASE_MASK,
          scrollTrigger: { trigger: wrap, start: "top 88%", once: true },
        }
      );
      gsap.fromTo(
        inner,
        { scale: 1.3 },
        {
          scale: 1.1,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: { trigger: wrap, start: "top 88%", once: true },
        }
      );
      if (parallax) {
        gsap.fromTo(
          inner,
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: wrap,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [parallax]);

  return (
    <div
      ref={wrapRef}
      data-cursor={cursor}
      className={`relative overflow-hidden bg-[#22201D] ${className}`}
    >
      <div ref={innerRef} className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
