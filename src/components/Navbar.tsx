"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { handleAnchor } from "@/lib/lenis";

interface NavbarProps {
  onOpenReservation: (note?: string) => void;
}

const NAV_LINKS = [
  { index: "01", label: "Philosophy", href: "#philosophy" },
  { index: "02", label: "Gallery", href: "#gallery" },
  { index: "03", label: "Menu", href: "#menu" },
  { index: "04", label: "Experience", href: "#experience" },
];

export default function Navbar({ onOpenReservation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#161513]/92 backdrop-blur-md border-b border-[#F4F0E8]/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[1.5px] bg-[#B59A6B] origin-left z-50"
        />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, "#top")}
            className="group flex items-baseline gap-3"
          >
            <span className="font-serif text-2xl md:text-[26px] tracking-[0.22em] text-[#F4F0E8] font-light">
              AURELIA
            </span>
            <span className="hidden sm:inline-block text-[9px] uppercase tracking-[0.32em] text-[#B59A6B]">
              SoHo · NY
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchor(e, link.href)}
                className="group relative flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#F4F0E8]/75 hover:text-[#F4F0E8] transition-colors py-1"
              >
                <span className="text-[9px] text-[#B59A6B] tabular-nums">
                  {link.index}
                </span>
                <span>{link.label}</span>
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#B59A6B] transition-all duration-300 ease-out group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <MagneticButton strength={0.18}>
              <button
                type="button"
                onClick={() => onOpenReservation()}
                className="group relative overflow-hidden px-6 py-2.5 border border-[#F4F0E8]/30 text-[11px] uppercase tracking-[0.24em] text-[#F4F0E8] transition-colors duration-300 hover:border-[#B59A6B] hover:text-[#161513] cursor-pointer"
              >
                <span className="absolute inset-0 bg-[#F4F0E8] translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative z-10">Reserve Table</span>
              </button>
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 text-[#F4F0E8] hover:text-[#B59A6B] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-30 bg-[#161513] flex flex-col justify-between px-8 pt-28 pb-12 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#F4F0E8]/10 border-y border-[#F4F0E8]/10">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx }}
                  onClick={(e) => {
                    setMobileOpen(false);
                    handleAnchor(e, link.href);
                  }}
                  className="py-5 flex items-baseline justify-between group"
                >
                  <span className="font-serif text-4xl text-[#F4F0E8] font-light group-hover:italic transition-all">
                    {link.label}
                  </span>
                  <span className="text-[11px] text-[#B59A6B] tabular-nums tracking-[0.2em]">
                    {link.index}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReservation();
                }}
                className="w-full py-4 bg-[#F4F0E8] text-[#161513] text-xs uppercase tracking-[0.26em] font-medium cursor-pointer"
              >
                Reserve a Table
              </button>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E867B] text-center">
                142 Mercer St · Tue–Sun 5:30 PM – 11:00 PM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
