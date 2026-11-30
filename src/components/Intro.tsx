'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReduced, markReady } from '@/lib/gsap';
import Mark from './Mark';

/** One-time cinematic opener per browser session: the monogram scales in, a counter runs, the curtain lifts. */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('hg:intro') === '1'; } catch { /* storage blocked */ }
    if (seen || prefersReduced() || !root.current) {
      setGone(true);
      markReady();
      return;
    }
    document.documentElement.style.overflow = 'hidden';
    const o = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        try { sessionStorage.setItem('hg:intro', '1'); } catch { /* ignore */ }
        document.documentElement.style.overflow = '';
        setGone(true);
      }
    });
    tl.fromTo('.intro-mark', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'expo.out' })
      .to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(o.v)).padStart(3, '0'); } }, 0.1)
      .to('.intro-bar', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0.1)
      .add(() => markReady(), 1.25)
      .to('.intro-inner', { opacity: 0, y: -24, duration: 0.45, ease: 'power2.in' }, 1.45)
      .to(root.current, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, 1.6);
    return () => { tl.kill(); document.documentElement.style.overflow = ''; };
  }, []);

  if (gone) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[300] grid place-items-center bg-[#070707]" aria-hidden="true">
      <div className="intro-inner flex flex-col items-center gap-8">
        <Mark className="intro-mark h-24 w-24 text-paper md:h-32 md:w-32" />
        <div className="h-px w-48 overflow-hidden bg-white/15"><div className="intro-bar h-full origin-left scale-x-0 bg-accent" /></div>
        <span ref={num} className="font-mono text-xs tracking-[0.3em] text-mute">000</span>
      </div>
    </div>
  );
}
