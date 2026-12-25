"use client";

import RevealText from "./RevealText";
import ImageReveal from "./ImageReveal";
import Photo from "./Photo";
import { CHEF_PHOTO } from "@/data/photography";

const METRICS = [
  {
    index: "01",
    value: "45",
    unit: "Days",
    title: "Himalayan Salt Dry-Aging",
    detail:
      "Every prime cut rests in our glass-walled aging room until the marbling concentrates to pure nuttiness.",
  },
  {
    index: "02",
    value: "480",
    unit: "+",
    title: "Old World Cellar Labels",
    detail:
      "Verticals of Côte de Nuits Burgundy, Piedmontese Barolo and single-vineyard grower Champagnes.",
  },
  {
    index: "03",
    value: "12",
    unit: "Courses",
    title: "Chef's Hearth Tasting",
    detail:
      "Six counter seats facing the live white-oak fire, shaped nightly by the morning harvest.",
  },
];

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative bg-[#F4F0E8] text-[#161513] py-24 md:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between border-t border-[#161513]/20 pt-4 text-[10px] uppercase tracking-[0.3em] text-[#5F584F]">
          <span>01 / Philosophy</span>
          <span className="hidden sm:inline">Executive Chef Julien Vance</span>
          <span>SoHo · New York</span>
        </div>

        <RevealText
          className="mt-14 md:mt-20 max-w-5xl font-serif font-light text-4xl sm:text-6xl lg:text-[4.5rem] leading-[1.05] tracking-[-0.025em] text-[#161513]"
          segments={[
            { text: "Fire is not an instrument of heat — it is an ingredient of" },
            { text: "memory, smoke,", className: "italic text-[#8C6F42]" },
            { text: "and quiet patience." },
          ]}
        />

        <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-x-16 items-start">
          <div className="lg:col-span-6 lg:pt-4 order-2 lg:order-1">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#8C6F42] font-medium">
              The Craft Behind the Hearth
            </p>
            <p className="mt-6 font-serif font-light text-2xl sm:text-3xl leading-[1.25] tracking-[-0.01em] text-[#161513]">
              Behind unmarked bronze doors on Mercer Street, we strip fine dining
              back to its elemental essentials.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-6 text-sm text-[#5F584F] leading-relaxed font-light">
              <p>
                Seasoned white-oak embers, hand-dived cold-water shellfish and
                produce harvested at dawn across the Hudson Valley. Nothing
                arrives that we did not choose by name.
              </p>
              <p>
                We reject theatrical excess in favor of precision. Every sauce is
                reduced for forty-eight hours; every plate is served at the exact
                second the ember crust settles.
              </p>
            </div>

            <div className="mt-10 pt-5 border-t border-[#161513]/15 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#161513]">
              <span>Julien Vance</span>
              <span className="text-[#5F584F]">Chef &amp; Proprietor</span>
            </div>
          </div>

          <figure className="lg:col-span-5 lg:col-start-8 order-1 lg:order-2">
            <ImageReveal className="aspect-[4/5]" cursor="VIEW">
              <Photo
                src={CHEF_PHOTO.src}
                alt={CHEF_PHOTO.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                quality={78}
                className="object-cover"
                style={{ objectPosition: CHEF_PHOTO.position }}
                label="The hearth"
              />
            </ImageReveal>
            <figcaption className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#5F584F]">
              <span>Fig. 01 — The Hearth, 7:40 PM</span>
              <span>36 Seats</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {METRICS.map((metric) => (
            <div key={metric.index} className="border-t border-[#161513]/20 pt-6">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#5F584F]">
                <span>{metric.index}</span>
                <span>{metric.title}</span>
              </div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-serif text-6xl sm:text-7xl font-light tracking-[-0.03em] tabular-nums text-[#161513]">
                  {metric.value}
                </span>
                <span className="font-serif italic text-2xl text-[#8C6F42]">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-4 text-sm text-[#5F584F] leading-relaxed font-light">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
