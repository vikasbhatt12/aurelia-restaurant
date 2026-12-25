"use client";

import { useEffect, useRef, useState, type UIEvent } from "react";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/motion";
import { scrollToY } from "@/lib/lenis";
import { GALLERY_FRAMES } from "@/data/photography";
import Photo from "./Photo";

const LAST = GALLERY_FRAMES.length - 1;
const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActive(Math.round(self.progress * LAST));
            if (barRef.current) gsap.set(barRef.current, { scaleX: self.progress });
          },
        },
      });
      triggerRef.current = slide.scrollTrigger ?? null;

      // Each photograph settles from a slight zoom as it enters the frame.
      gsap.utils.toArray<HTMLElement>("[data-gallery-img]", track).forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.2 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: slide,
              start: "left 100%",
              end: "left 25%",
              scrub: true,
            },
          }
        );
      });

      return () => {
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const goTo = (index: number) => {
    const st = triggerRef.current;
    if (st) {
      scrollToY(st.start + ((st.end - st.start) * index) / LAST);
      return;
    }
    const track = trackRef.current;
    const scroller = scrollerRef.current;
    const frame = track?.children[index] as HTMLElement | undefined;
    if (scroller && frame) {
      scroller.scrollTo({ left: frame.offsetLeft - 24, behavior: "smooth" });
    }
  };

  // Touch / trackpad scrolling on small screens uses native snap scrolling.
  const handleNativeScroll = (e: UIEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return;
    const step = first.offsetWidth + 24;
    const next = Math.min(LAST, Math.round(e.currentTarget.scrollLeft / step));
    setActive((prev) => (prev === next ? prev : next));
  };

  const current = GALLERY_FRAMES[active];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#161513] text-[#F4F0E8] lg:h-screen overflow-hidden"
    >
      <div className="flex flex-col justify-between gap-10 py-20 lg:py-14 lg:h-full">
        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between border-t border-[#F4F0E8]/15 pt-4 text-[10px] uppercase tracking-[0.3em] text-[#8E867B]">
            <span>02 / Atmosphere</span>
            <span className="hidden sm:inline">Scroll to move through the room</span>
            <span className="text-[#B59A6B] tabular-nums">
              {pad(active)} — {pad(LAST)}
            </span>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] text-[#F4F0E8]">
              Inside <span className="italic text-[#B59A6B]">Aurelia</span>
            </h2>

            <nav aria-label="Gallery slides" className="flex items-end gap-5 sm:gap-8">
              {GALLERY_FRAMES.map((frame, i) => (
                <button
                  type="button"
                  key={frame.index}
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${frame.title}`}
                  aria-current={i === active}
                  className="group flex flex-col items-start gap-2 cursor-pointer"
                >
                  <span
                    className={`text-[10px] tabular-nums tracking-[0.24em] transition-colors ${
                      i === active ? "text-[#B59A6B]" : "text-[#8E867B] group-hover:text-[#F4F0E8]"
                    }`}
                  >
                    {frame.index}
                  </span>
                  <span
                    className={`block h-px transition-all duration-500 ${
                      i === active ? "w-12 sm:w-16 bg-[#B59A6B]" : "w-6 sm:w-8 bg-[#F4F0E8]/25 group-hover:bg-[#F4F0E8]/60"
                    }`}
                  />
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleNativeScroll}
          className="overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden overscroll-x-contain"
        >
          <div ref={trackRef} className="flex gap-6 w-max px-6 md:px-12">
            {GALLERY_FRAMES.map((frame, i) => (
              <figure
                key={frame.index}
                data-cursor="EXPLORE"
                className={`snap-start shrink-0 w-[82vw] sm:w-[62vw] lg:w-[46vw] transition-opacity duration-700 ${
                  i === active ? "opacity-100" : "lg:opacity-40"
                }`}
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[#22201D]">
                  <div data-gallery-img className="absolute inset-0">
                    <Photo
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      sizes="(max-width: 1024px) 82vw, 46vw"
                      quality={76}
                      className="object-cover"
                      style={{ objectPosition: frame.position }}
                      label={frame.title}
                    />
                  </div>
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#F4F0E8]/12 pb-3">
                  <span className="font-serif text-2xl sm:text-3xl font-light text-[#F4F0E8]">
                    {frame.title}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#B59A6B] text-right">
                    {frame.subtitle}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 flex items-center justify-between gap-8">
          <p
            key={current.index}
            aria-live="polite"
            className="font-serif italic font-light text-lg sm:text-xl text-[#F4F0E8]/80 max-w-xl"
          >
            {current.caption}
          </p>
          <div className="hidden lg:block w-40 h-px bg-[#F4F0E8]/15 overflow-hidden shrink-0">
            <div
              ref={barRef}
              className="h-full bg-[#B59A6B] origin-left scale-x-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
