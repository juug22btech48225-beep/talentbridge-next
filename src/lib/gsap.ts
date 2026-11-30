'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Lenis instance is stored on window so any component can scroll programmatically. */
export function scrollToTarget(target: string | number, immediate = false) {
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string | number, o?: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(target, { offset: 0, duration: immediate ? 0 : 1.4, immediate });
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
}

/** Page content waits for the opener (Intro) before playing entrance animations. */
export function markReady() {
  (window as unknown as { __hgReady?: boolean }).__hgReady = true;
  window.dispatchEvent(new Event('hg:ready'));
}
export function onReady(cb: () => void) {
  if ((window as unknown as { __hgReady?: boolean }).__hgReady) { cb(); return () => {}; }
  const h = () => cb();
  window.addEventListener('hg:ready', h, { once: true });
  return () => window.removeEventListener('hg:ready', h);
}
