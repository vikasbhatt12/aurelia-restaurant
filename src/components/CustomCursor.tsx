"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 36, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 36, mass: 0.5 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor"));
        setIsPointer(true);
      } else {
        setLabel(null);
        const interactive = target?.closest("a, button, input, select");
        setIsPointer(Boolean(interactive));
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: label ? 76 : isPointer ? 34 : 10,
          height: label ? 76 : isPointer ? 34 : 10,
          backgroundColor: label
            ? "#0B0A09"
            : isPointer
            ? "rgba(179, 150, 104, 0.22)"
            : "#B39668",
          borderColor: label
            ? "rgba(179, 150, 104, 0.7)"
            : isPointer
            ? "rgba(179, 150, 104, 0.75)"
            : "transparent",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="rounded-full border flex items-center justify-center backdrop-blur-sm"
      >
        {label && (
          <span className="text-[9px] uppercase tracking-[0.24em] text-[#EAE3D5] font-medium">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
