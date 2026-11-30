'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReduced } from '@/lib/gsap';

/** Number that counts up when it scrolls into view. */
export default function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) { el.textContent = `${to}${suffix}`; return; }
    const o = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(o, {
        v: to, duration: 2, ease: 'power3.out',
        onUpdate: () => { el.textContent = `${Math.round(o.v)}${suffix}`; },
        scrollTrigger: { trigger: el, start: 'top 92%', once: true }
      });
    });
    return () => ctx.revert();
  }, [to, suffix]);

  return <span ref={ref}>{`${to}${suffix}`}</span>;
}
