"use client";

import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_PHOTOS } from "@/data/photography";
import ImageReveal from "./ImageReveal";
import RevealText from "./RevealText";
import Photo from "./Photo";
import MagneticButton from "./MagneticButton";

interface ReservationBannerProps {
  onOpenReservation: (note?: string) => void;
}

const EXPERIENCES = [
  {
    index: "01",
    title: "The Chef's Hearth Counter",
    capacity: "6 seats nightly",
    price: "$245 per guest",
    description:
      "Front-row seats beside the open white-oak embers. Twelve spontaneous courses, plated by Chef Julien Vance within arm's reach.",
    details: ["12 courses", "Wine pairing +$155", "Seated 18:15 & 20:30"],
    note: "Preference: Chef's Hearth Counter (12-Course Tasting)",
    photo: EXPERIENCE_PHOTOS.counter,
    aspect: "aspect-[4/5]",
    offset: "",
  },
  {
    index: "02",
    title: "The Private Wine Cellar",
    capacity: "8 – 16 guests",
    price: "Bespoke menu",
    description:
      "A table for ten among 480 rare vintages, enclosed in smoked glass and limestone with a dedicated sommelier and letterpress menus.",
    details: ["Custom menu", "Dedicated sommelier", "Sunday – Thursday"],
    note: "Preference: Private Wine Cellar Dining",
    photo: EXPERIENCE_PHOTOS.cellar,
    aspect: "aspect-[4/5]",
    offset: "lg:mt-28",
  },
];

export default function ReservationBanner({
  onOpenReservation,
}: ReservationBannerProps) {
  return (
    <section
      id="experience"
      className="relative bg-[#161513] text-[#F4F0E8] py-24 md:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between border-t border-[#F4F0E8]/15 pt-4 text-[10px] uppercase tracking-[0.3em] text-[#8E867B]">
          <span>04 / Counter &amp; Private Dining</span>
          <span className="hidden sm:inline">Books open 30 days ahead</span>
          <span>10:00 AM EST</span>
        </div>

        <RevealText
          className="mt-14 md:mt-20 max-w-4xl font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-[-0.03em]"
          segments={[
            { text: "Two ways to" },
            { text: "sit with us.", className: "italic text-[#C6AC7C]" },
          ]}
        />

        <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-x-20">
          {EXPERIENCES.map((exp) => (
            <article key={exp.index} className={exp.offset}>
              <button
                type="button"
                onClick={() => onOpenReservation(exp.note)}
                aria-label={`Request ${exp.title}`}
                className="group block w-full text-left cursor-pointer"
              >
                <ImageReveal className={exp.aspect} cursor="RESERVE">
                  <Photo
                    src={exp.photo.src}
                    alt={exp.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    quality={76}
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    style={{ objectPosition: exp.photo.position }}
                    label={exp.title}
                  />
                </ImageReveal>

                <div className="mt-6 flex items-baseline justify-between gap-4 text-[10px] uppercase tracking-[0.26em]">
                  <span className="text-[#B59A6B] tabular-nums">{exp.index}</span>
                  <span className="text-[#8E867B]">{exp.capacity}</span>
                </div>

                <h3 className="mt-3 font-serif font-light text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-[#F4F0E8] transition-[font-style,color] duration-500 group-hover:italic group-hover:text-[#C6AC7C]">
                  {exp.title}
                </h3>
                <p className="mt-4 text-sm text-[#F4F0E8]/70 leading-relaxed font-light max-w-lg">
                  {exp.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-[#8E867B]">
                  {exp.details.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center justify-between border-t border-[#F4F0E8]/15 pt-5">
                  <span className="font-serif text-2xl font-light text-[#F4F0E8]">
                    {exp.price}
                  </span>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F4F0E8] group-hover:text-[#C6AC7C] transition-colors">
                    Request this table
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-28 md:mt-40 border-t border-[#F4F0E8]/15 pt-16 md:pt-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#B59A6B]">
              Tonight&apos;s remaining seatings · 18:15 &amp; 20:30
            </span>
            <RevealText
              className="mt-4 font-serif font-light text-5xl sm:text-7xl lg:text-8xl tracking-[-0.03em] leading-[0.95]"
              segments={[
                { text: "Reserve an" },
                { text: "evening.", className: "italic text-[#C6AC7C]" },
              ]}
            />
          </div>

          <MagneticButton strength={0.2}>
            <button
              type="button"
              onClick={() => onOpenReservation()}
              data-cursor="BOOK"
              className="group relative overflow-hidden inline-flex items-center gap-4 px-10 py-5 bg-[#F4F0E8] text-[#161513] text-xs uppercase tracking-[0.26em] font-medium cursor-pointer"
            >
              <span className="absolute inset-0 bg-[#B59A6B] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <span className="relative z-10">Book a Table</span>
              <ArrowUpRight className="relative z-10 w-4 h-4" />
            </button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
