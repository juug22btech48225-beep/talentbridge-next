'use client';

import { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { gsap, onReady, prefersReduced, scrollToTarget } from '@/lib/gsap';
import { TLink } from './PageTransition';
import Magnetic from './Magnetic';
import Words from './Words';
import Clock from './Clock';

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // keep autoplay robust (some mobile browsers pause until data is ready)
    video.current?.play().catch(() => {});
    if (prefersReduced()) { video.current?.pause(); gsap.set('.h-fade', { opacity: 1 }); return; }

    const ctx = gsap.context(() => {
      gsap.set('.h-fade', { opacity: 0, y: 24 });
      const off = onReady(() => {
        gsap.to('.h-fade', { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.9 });
        gsap.fromTo('.h-video', { scale: 1.25 }, { scale: 1.05, duration: 2.6, ease: 'expo.out' });
      });
      // parallax + fade-out as the hero scrolls away
      gsap.to('.h-video-wrap', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.h-copy', { yPercent: -14, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '80% top', scrub: true } });
      return () => off();
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden" aria-label="Introduction">
      <div className="h-video-wrap absolute inset-0 -z-0">
        <video
          ref={video}
          className="h-video h-full w-full object-cover"
          src="/vid/hero-sunrise.mp4"
          poster="/img/aerial-singapore.jpg"
          autoPlay muted loop playsInline preload="metadata"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,transparent_20%,rgba(7,7,7,0.6)_100%)]" />
      </div>

      <div className="h-copy pad relative z-10 pb-10 pt-32 md:pb-14">
        <p className="h-fade eyebrow mb-6 flex items-center gap-3 text-paper/70">
          <span className="inline-block h-px w-10 bg-accent" />
          Singapore · Global technology holding group
        </p>
        <h1 className="text-mega max-w-[16ch] font-bold">
          <Words mode="load" as="span" className="block" text="Building companies" />
          <Words mode="load" as="span" className="block" delay={0.15} text="for an *autonomous*" />
          <Words mode="load" as="span" className="block" delay={0.3} text="world." />
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <div className="h-fade flex flex-wrap items-center gap-3">
            <Magnetic>
              <button type="button" data-cursor="Scroll" onClick={() => scrollToTarget('#work')} className="btn-pill btn-solid">
                Explore work <ArrowDownRight size={16} />
              </button>
            </Magnetic>
            <Magnetic>
              <TLink href="/contact" className="btn-pill btn-ghost">Contact <ArrowUpRight size={16} /></TLink>
            </Magnetic>
          </div>
          <div className="h-fade flex items-end justify-between gap-10 md:justify-end">
            <p className="max-w-[16rem] text-sm leading-relaxed text-paper/75">A Singapore institution.<br />Built for the world.</p>
            <div className="hidden text-right font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/60 sm:block">
              <p>SGT</p>
              <p className="text-base tracking-widest text-paper"><Clock tz="Asia/Singapore" seconds /></p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-fade pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex" aria-hidden="true">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.3em] text-paper/60">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-0 bg-white" style={{ animation: 'scroll-line 2.2s cubic-bezier(.7,0,.3,1) infinite' }} />
        </span>
      </div>
    </section>
  );
}
