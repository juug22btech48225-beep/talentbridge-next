'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap, prefersReduced } from '@/lib/gsap';

/** Fade-and-rise entrance on scroll. Children of `stagger` mode animate one after another. */
export default function Fade({
  children, as: Tag = 'div', className = '', delay = 0, y = 36, stagger = false
}: { children: ReactNode; as?: ElementType; className?: string; delay?: number; y?: number; stagger?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) { gsap.set(el, { opacity: 1 }); if (stagger) gsap.set(el.children, { opacity: 1 }); return; }
    const targets = stagger ? Array.from(el.children) : el;
    gsap.set(el, { opacity: 1 });
    const ctx = gsap.context(() => {
      gsap.fromTo(targets, { opacity: 0, y }, {
        opacity: 1, y: 0, duration: 1.1, delay, ease: 'expo.out', stagger: stagger ? 0.09 : 0,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    }, el);
    return () => ctx.revert();
  }, [delay, y, stagger]);

  return <Tag ref={ref} className={`rv ${className}`}>{children}</Tag>;
}
