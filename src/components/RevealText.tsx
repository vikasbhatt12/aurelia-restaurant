"use client";

import { Fragment, useEffect, useRef, type ElementType } from "react";
import { gsap, MOTION_OK, EASE_EDITORIAL } from "@/lib/motion";

export interface TextSegment {
  text: string;
  className?: string;
}

interface RevealTextProps {
  segments: TextSegment[];
  as?: ElementType;
  className?: string;
  stagger?: number;
  start?: string;
}

/** Word-masked heading reveal, triggered once as the heading enters view. */
export default function RevealText({
  segments,
  as: Tag = "h2",
  className = "",
  stagger = 0.05,
  start = "top 85%",
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 115,
        duration: 1.2,
        ease: EASE_EDITORIAL,
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      });
    });
    return () => mm.revert();
  }, [stagger, start]);

  return (
    <Tag ref={ref} className={className}>
      {segments.map((segment, si) =>
        segment.text
          .split(" ")
          .filter(Boolean)
          .map((word, wi) => (
            <Fragment key={`${si}-${wi}`}>
              <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
                <span data-word className={`inline-block ${segment.className ?? ""}`}>
                  {word}
                </span>
              </span>{" "}
            </Fragment>
          ))
      )}
    </Tag>
  );
}
