'use client';

import { useEffect, useRef } from 'react';
import { gsap, isFinePointer, prefersReduced } from '@/lib/gsap';

/**
 * Custom cursor. Elements opt in with data-cursor="Label" (shows a labelled bubble);
 * links and buttons grow the dot. Disabled on touch devices and for reduced motion.
 */
export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isFinePointer() || prefersReduced() || !root.current) return;
    const el = root.current;
    document.documentElement.classList.add('has-cursor');
    const x = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3' });
    gsap.set(el, { x: -100, y: -100 });

    const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>('[data-cursor]');
      if (labelled) {
        if (label.current) label.current.textContent = labelled.dataset.cursor ?? '';
        el.classList.add('on-label');
        el.classList.remove('on-link');
      } else {
        el.classList.remove('on-label');
        el.classList.toggle('on-link', !!t?.closest('a, button, input, textarea, [role=button]'));
      }
    };
    const leave = () => gsap.to(el, { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to(el, { autoAlpha: 1, duration: 0.2 });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
    };
  }, []);

  return (
    <div ref={root} className="cursor" aria-hidden="true">
      <div className="dot" />
      <div className="ring"><span ref={label} /></div>
    </div>
  );
}
