'use client';

import { useEffect, useRef, type ElementType } from 'react';
import { gsap, prefersReduced, onReady } from '@/lib/gsap';

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** reveal on scroll (default), on mount, or scrub word opacity with scroll */
  mode?: 'view' | 'load' | 'scrub';
  delay?: number;
  stagger?: number;
};

/**
 * Masked word reveal. Wrap a phrase in *asterisks* to render it in the italic serif accent.
 * Each word sits inside an overflow-hidden mask and slides up into view.
 */
export default function Words({ text, as: Tag = 'span', className = '', mode = 'view', delay = 0, stagger = 0.045 }: Props) {
  const ref = useRef<HTMLElement>(null);

  // tokenise: [{ word, em }]
  const tokens: { word: string; em: boolean }[] = [];
  let em = false;
  for (const part of text.split(/(\*)/)) {
    if (part === '*') { em = !em; continue; }
    for (const word of part.split(/\s+/).filter(Boolean)) tokens.push({ word, em });
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>('.w');
    if (prefersReduced()) { gsap.set(el, { opacity: 1 }); gsap.set(words, { opacity: 1, yPercent: 0 }); return; }
    gsap.set(el, { opacity: 1 });

    let off = () => {};
    const ctx = gsap.context(() => {
      if (mode === 'scrub') {
        gsap.fromTo(words, { opacity: 0.14 }, {
          opacity: 1, ease: 'none', stagger: 0.1,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.6 }
        });
        return;
      }
      const vars = { yPercent: 0, y: 0, rotate: 0, opacity: 1, duration: 1.15, ease: 'expo.out', stagger, delay } as gsap.TweenVars;
      const from = { yPercent: 115, y: 0, rotate: 4, opacity: 0 };
      if (mode === 'load') { gsap.set(words, from); off = onReady(() => { gsap.to(words, vars); }); }
      else gsap.fromTo(words, from, { ...vars, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    }, el);
    return () => { off(); ctx.revert(); };
  }, [mode, delay, stagger, text]);

  return (
    <Tag ref={ref} className={`rv ${className}`}>
      <span className="sr-only">{tokens.map((t) => t.word).join(' ')}</span>
      {tokens.map((t, i) => (
        <span key={i} aria-hidden="true">
          <span className="mask"><span className={`w ${t.em ? 'serif-i' : ''}`}>{t.word}</span></span>
          {i < tokens.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
