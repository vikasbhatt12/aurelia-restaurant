import type Lenis from "lenis";
import type { MouseEvent } from "react";

let instance: Lenis | null = null;

export function setLenis(next: Lenis | null) {
  instance = next;
}

export function setScrollLocked(locked: boolean) {
  if (typeof document !== "undefined") {
    document.body.style.overflow = locked ? "hidden" : "";
  }
  if (!instance) return;
  if (locked) instance.stop();
  else instance.start();
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToY(y: number) {
  if (instance) {
    instance.scrollTo(y, { duration: 1.4 });
    return;
  }
  window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function scrollToTarget(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  if (instance) {
    instance.scrollTo(el, {
      duration: 1.7,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/** onClick handler for in-page anchors: eased scroll instead of a hard jump. */
export function handleAnchor(e: MouseEvent<HTMLElement>, href: string) {
  e.preventDefault();
  scrollToTarget(href);
}
