"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const immediate = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(immediate);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 10;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setDone(true), 220);
      } else {
        setProgress(current);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#161513] flex flex-col justify-between p-8 md:p-14 text-[#F4F0E8]"
        >
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-[#B59A6B]">
            <span>Aurelia · SoHo</span>
            <span>40.7233° N, 74.0005° W</span>
          </div>

          <div className="flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-4xl sm:text-6xl tracking-[0.26em] font-light text-[#F4F0E8]"
            >
              AURELIA
            </motion.div>
            <div className="mt-5 w-48 h-[1px] bg-[#F4F0E8]/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#B59A6B]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#8E867B]">
              Open-Fire Gastronomy
            </span>
            <span className="font-serif text-5xl sm:text-7xl font-light tabular-nums leading-none text-[#F4F0E8]">
              {String(progress).padStart(2, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
