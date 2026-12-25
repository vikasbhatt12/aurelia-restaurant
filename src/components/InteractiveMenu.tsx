"use client";

import { useState, useEffect } from "react";
import Photo from "./Photo";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, X, Wine } from "lucide-react";
import { DISHES, MENU_CATEGORIES, Dish, MenuCategory } from "@/data/menu";

interface InteractiveMenuProps {
  onOpenReservation: (note?: string) => void;
}

export default function InteractiveMenu({
  onOpenReservation,
}: InteractiveMenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [signaturesOnly, setSignaturesOnly] = useState(false);
  const [hoveredDish, setHoveredDish] = useState<Dish | null>(null);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [previewReady, setPreviewReady] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const previewX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.6 });
  const previewY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.6 });

  const filteredDishes = DISHES.filter((dish) => {
    const matchesCat =
      activeCategory === "All" || dish.category === activeCategory;
    const matchesSig = !signaturesOnly || dish.signature;
    return matchesCat && matchesSig;
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDish(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseX.set(e.clientX + 28);
    mouseY.set(e.clientY - 140);
  };

  const stepDish = (direction: 1 | -1) => {
    if (!selectedDish) return;
    const index = DISHES.findIndex((d) => d.id === selectedDish.id);
    setSelectedDish(DISHES[(index + direction + DISHES.length) % DISHES.length]);
  };

  const selectedIndex = selectedDish
    ? DISHES.findIndex((d) => d.id === selectedDish.id)
    : -1;

  return (
    <section
      id="menu"
      className="relative bg-[#F4F0E8] text-[#161513] py-24 md:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between border-t border-[#161513]/20 pt-4 text-[10px] uppercase tracking-[0.3em] text-[#5F584F]">
          <span>03 / The Menu</span>
          <span className="hidden sm:inline">Autumn — Winter Progression</span>
          <span>À La Carte &amp; Tasting</span>
        </div>

        <div className="mt-12 md:mt-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="font-serif font-light text-5xl sm:text-6xl lg:text-7xl tracking-[-0.03em] leading-[0.95] text-[#161513]">
            Seasonal <span className="italic text-[#8C6F42]">Selection</span>
          </h2>
          <p className="max-w-md text-sm text-[#5F584F] leading-relaxed font-light">
            Hover over any course to preview the plating. Select a dish to open
            full tasting notes, provenance, and Head Sommelier pairings.
          </p>
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#161513]/15 pb-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? DISHES.length
                  : DISHES.filter((d) => d.category === category).length;

              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#161513] font-medium"
                      : "text-[#5F584F] hover:text-[#161513]"
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-1.5 text-[9px] tabular-nums opacity-60">
                    ({count})
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeEditorialTabLine"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute left-0 right-0 -bottom-[17px] h-[2px] bg-[#8C6F42]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSignaturesOnly((prev) => !prev)}
            className={`self-start md:self-auto text-[10px] uppercase tracking-[0.24em] px-4 py-2 border transition-colors cursor-pointer ${
              signaturesOnly
                ? "border-[#161513] bg-[#161513] text-[#F4F0E8]"
                : "border-[#161513]/25 text-[#161513] hover:border-[#161513]"
            }`}
          >
            {signaturesOnly ? "✓ Chef's Signatures" : "Chef's Signatures Only"}
          </button>
        </div>

        <div
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredDish(null)}
          className="relative mt-2 divide-y divide-[#161513]/15 border-b border-[#161513]/15"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish, idx) => (
              <motion.div
                layout
                key={dish.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => {
                  setHoveredDish(dish);
                  setPreviewReady(true);
                }}
                onFocus={() => {
                  setHoveredDish(dish);
                  setPreviewReady(true);
                }}
                onBlur={() => setHoveredDish(null)}
                onClick={() => setSelectedDish(dish)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedDish(dish);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${dish.name}, $${dish.price}. Open tasting notes`}
                data-cursor="TASTE"
                className={`group relative py-7 md:py-9 grid grid-cols-12 gap-4 items-baseline cursor-pointer transition-opacity duration-500 px-2 -mx-2 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#8C6F42] ${
                  hoveredDish && hoveredDish.id !== dish.id ? "opacity-35" : "opacity-100"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 h-px w-full origin-left scale-x-0 bg-[#8C6F42] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
                <div className="col-span-2 sm:col-span-1 text-[11px] tabular-nums tracking-[0.2em] text-[#5F584F] group-hover:text-[#8C6F42] transition-colors">
                  {String(idx + 1).padStart(2, "0")}
                </div>

                <div className="col-span-10 sm:col-span-6 md:col-span-6">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-serif text-2xl sm:text-3xl md:text-[2.15rem] font-light text-[#161513] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-hover:italic">
                      {dish.name}
                    </h3>
                    {dish.signature && (
                      <span className="text-[9px] uppercase tracking-[0.24em] text-[#8C6F42] border border-[#8C6F42]/40 px-2 py-0.5">
                        Signature
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5F584F] font-light transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {dish.subtitle}
                  </p>
                </div>

                <div className="hidden md:block md:col-span-3 text-[10px] uppercase tracking-[0.26em] text-[#5F584F]">
                  {dish.category}
                </div>

                <div className="col-span-12 sm:col-span-5 md:col-span-2 flex items-center justify-between sm:justify-end gap-5 pl-10 sm:pl-0">
                  <span className="font-serif text-2xl sm:text-3xl font-light tabular-nums text-[#161513]">
                    ${dish.price}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#5F584F] transition-all duration-300 group-hover:text-[#8C6F42] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredDishes.length === 0 && (
            <div className="py-16 text-center text-sm text-[#5F584F]">
              No courses match this filter.{" "}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSignaturesOnly(false);
                }}
                className="text-[#8C6F42] underline underline-offset-4 ml-1 cursor-pointer"
              >
                Reset selection
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] uppercase tracking-[0.26em] text-[#5F584F]">
          <span>12-Course Chef&apos;s Hearth Tasting · $245 per guest</span>
          <span>Sommelier Wine Pairing · $155 per guest</span>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ x: previewX, y: previewY }}
        animate={{
          opacity: hoveredDish && !selectedDish ? 1 : 0,
          scale: hoveredDish && !selectedDish ? 1 : 0.92,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block w-60 h-72 overflow-hidden bg-[#22201D] shadow-[0_24px_60px_rgba(22,21,19,0.28)] border border-[#161513]/15"
      >
        {previewReady &&
          DISHES.map((dish) => (
            <Photo
              key={dish.id}
              src={dish.image}
              alt=""
              fill
              sizes="240px"
              quality={70}
              label={dish.name}
              className={`object-cover transition-opacity duration-500 ${
                hoveredDish?.id === dish.id ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-[#161513]/85 flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.26em] text-[#B59A6B]">
            {hoveredDish?.category}
          </span>
          <span className="text-[9px] uppercase tracking-[0.22em] text-[#F4F0E8]/80">
            View
          </span>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 z-50 bg-[#161513]/70 backdrop-blur-sm flex justify-end"
          >
            <motion.dialog
              open
              aria-modal="true"
              aria-label={selectedDish.name}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative m-0 p-0 ml-auto w-full max-w-xl h-full max-h-none bg-[#161513] text-[#F4F0E8] border-l border-[#F4F0E8]/12 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-[#22201D]">
                  <Photo
                    src={selectedDish.image}
                    alt={selectedDish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 576px"
                    quality={78}
                    label={selectedDish.name}
                    className="object-cover"
                  />
                  <button
                    type="button"
                    autoFocus
                    onClick={() => setSelectedDish(null)}
                    aria-label="Close dish tasting notes"
                    className="absolute top-6 right-6 p-2.5 bg-[#161513]/85 border border-[#F4F0E8]/20 text-[#F4F0E8] hover:border-[#B59A6B] hover:text-[#B59A6B] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-8 sm:p-10 space-y-7">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#B59A6B] border-b border-[#F4F0E8]/12 pb-3">
                    <span>{selectedDish.category}</span>
                    <span>
                      {selectedDish.signature
                        ? "Chef's Signature Course"
                        : "Seasonal Course"}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="font-serif text-4xl sm:text-5xl font-light text-[#F4F0E8] leading-[1.02]">
                      {selectedDish.name}
                    </h3>
                    <span className="font-serif text-3xl font-light tabular-nums text-[#B59A6B]">
                      ${selectedDish.price}
                    </span>
                  </div>

                  <p className="text-xs uppercase tracking-[0.2em] text-[#8E867B]">
                    {selectedDish.subtitle}
                  </p>

                  {selectedDish.dietary && selectedDish.dietary.length > 0 && (
                    <ul className="flex flex-wrap gap-2 -mt-3">
                      {selectedDish.dietary.map((tag) => (
                        <li
                          key={tag}
                          className="text-[9px] uppercase tracking-[0.22em] text-[#B59A6B] border border-[#B59A6B]/40 px-2 py-1"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="text-sm sm:text-base text-[#F4F0E8]/80 leading-relaxed font-light">
                    {selectedDish.description}
                  </p>

                  <div className="border-l border-[#B59A6B] pl-5 py-1">
                    <div className="text-[10px] uppercase tracking-[0.26em] text-[#B59A6B] mb-1.5">
                      Palate &amp; Tasting Notes
                    </div>
                    <p className="font-serif italic text-xl text-[#F4F0E8]/95 leading-snug">
                      &ldquo;{selectedDish.tastingNotes}&rdquo;
                    </p>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase tracking-[0.26em] text-[#8E867B] mb-3">
                      Key Provenance
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedDish.ingredients.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-3 py-1.5 border border-[#F4F0E8]/15 text-[#F4F0E8]/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#F4F0E8]/12 pt-5 flex items-start gap-3.5">
                    <Wine className="w-4 h-4 text-[#B59A6B] shrink-0 mt-1" />
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.26em] text-[#B59A6B]">
                        Sommelier Pairing
                      </div>
                      <div className="text-sm text-[#F4F0E8] mt-1 font-light">
                        {selectedDish.pairing}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 sm:px-10 border-t border-[#F4F0E8]/12 bg-[#161513] space-y-5">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#8E867B]">
                  <button
                    type="button"
                    onClick={() => stepDish(-1)}
                    className="hover:text-[#B59A6B] transition-colors cursor-pointer"
                  >
                    ← Previous
                  </button>
                  <span className="tabular-nums text-[#F4F0E8]/70">
                    Course {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(DISHES.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepDish(1)}
                    className="hover:text-[#B59A6B] transition-colors cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const dishName = selectedDish.name;
                    setSelectedDish(null);
                    onOpenReservation(`Interested in tasting: ${dishName}`);
                  }}
                  className="group relative overflow-hidden w-full py-4 bg-[#F4F0E8] text-[#161513] text-[11px] uppercase tracking-[0.26em] font-medium flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span className="absolute inset-0 bg-[#B59A6B] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                  <span className="relative z-10">
                    Reserve Table for This Tasting
                  </span>
                  <ArrowUpRight className="relative z-10 w-4 h-4" />
                </button>
              </div>
            </motion.dialog>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
